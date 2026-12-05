import ast
import sys
import subprocess


def strip_docstrings(tree: ast.AST) -> ast.AST:
    """Remove leading string-literal expression statements (docstrings) from Module, ClassDef, FunctionDef, AsyncFunctionDef."""
    for node in ast.walk(tree):
        if isinstance(node, (ast.Module, ast.ClassDef, ast.FunctionDef, ast.AsyncFunctionDef)):
            if (
                node.body
                and isinstance(node.body[0], ast.Expr)
                and isinstance(node.body[0].value, ast.Constant)
                and isinstance(node.body[0].value.value, str)
            ):
                node.body = node.body[1:]
    return tree


def dump_normalized(source: str) -> str:
    tree = ast.parse(source)
    tree = strip_docstrings(tree)
    return ast.dump(tree, annotate_fields=True, include_attributes=False)


def main() -> int:
    if len(sys.argv) < 2:
        print("Usage: verify_comments_only.py <file1.py> [file2.py ...]", file=sys.stderr)
        return 2

    failures = 0
    for rel_path in sys.argv[1:]:
        try:
            orig_bytes = subprocess.check_output(
                ["git", "show", f"main:{rel_path}"],
                stderr=subprocess.PIPE,
            )
            orig_src = orig_bytes.decode("utf-8-sig")
        except subprocess.CalledProcessError:
            # New file added on branch: not a modified existing file
            continue

        with open(rel_path, "r", encoding="utf-8-sig") as f:
            curr_src = f.read()

        try:
            orig_dump = dump_normalized(orig_src)
        except SyntaxError as e:
            print(f"[ERREUR] Syntaxe invalide dans main:{rel_path}: {e}", file=sys.stderr)
            failures += 1
            continue

        try:
            curr_dump = dump_normalized(curr_src)
        except SyntaxError as e:
            print(f"[ERREUR] Syntaxe invalide dans {rel_path}: {e}", file=sys.stderr)
            failures += 1
            continue

        if orig_dump != curr_dump:
            print(f"[ECHEC] Changement de code détecté (hors commentaires/docstrings) dans : {rel_path}", file=sys.stderr)
            failures += 1

    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
