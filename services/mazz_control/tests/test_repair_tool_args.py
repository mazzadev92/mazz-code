"""Regression tests for _repair_tool_args in routes_anthropic.

Guards against missing `re` import and verifies JSON repair for valid JSON,
markdown fences, trailing commas, unclosed braces, and empty input.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

import app as _gateway  # noqa: E402,F401  (imported first: routes_anthropic imports app)
from routes_anthropic import _repair_tool_args  # noqa: E402


def test_repair_tool_args_valid_json():
    assert _repair_tool_args('{"a": 1, "b": "ok"}') == {"a": 1, "b": "ok"}
    assert _repair_tool_args('  {"nested": {"items": [1, 2, 3]}}  ') == {"nested": {"items": [1, 2, 3]}}


def test_repair_tool_args_markdown_fences():
    fenced = '```json\n{"a": 1, "path": "app.py"}\n```'
    assert _repair_tool_args(fenced) == {"a": 1, "path": "app.py"}

    plain_fenced = '```\n{"a": 2}\n```'
    assert _repair_tool_args(plain_fenced) == {"a": 2}

    fenced_trailing = '```json\n{"a": 1,}\n```'
    assert _repair_tool_args(fenced_trailing) == {"a": 1}


def test_repair_tool_args_trailing_commas():
    assert _repair_tool_args('{"a": 1,}') == {"a": 1}
    assert _repair_tool_args('{"a": [1, 2,], "b": {"c": 3,},}') == {"a": [1, 2], "b": {"c": 3}}


def test_repair_tool_args_missing_closing_brace():
    assert _repair_tool_args('{"a": 1') == {"a": 1}
    assert _repair_tool_args('{"a": {"b": 2') == {"a": {"b": 2}}


def test_repair_tool_args_empty_and_unparseable():
    assert _repair_tool_args("") == {}
    assert _repair_tool_args("   \n\t  ") == {}
    assert _repair_tool_args("not valid json at all") == {}
