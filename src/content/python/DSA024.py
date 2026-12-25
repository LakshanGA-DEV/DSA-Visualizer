#@ array list(text); at=i; title=Text
#@ stack stack; title=Open brackets
#$ O(n) ; O(n)
def is_balanced(text):
    closes = {")": "(", "]": "[", "}": "{"}
    stack = []
    for i in range(len(text)):
        ch = text[i]
        if ch in "([{":
            stack.append(ch)  #: '{ch}' opens: push it
        elif ch in closes:
            if not stack or stack[-1] != closes[ch]:  #: '{ch}' does not match the top. The text is wrong || '{ch}' closes the top '{stack[-1]}'
                return False
            stack.pop()  #: Pop it. {len(stack)} still open
    return not stack  #: At the end {len(stack)} brackets are open, so balanced = {_}

text = "{[()]}"  #? Brackets
print(text, "->", is_balanced(text))
for other in ["(]", "([)]", "((", "a(b)c"]:
    print(other, "->", is_balanced(other))
#% is_balanced ; n ; "(" * (n // 2) + ")" * (n // 2) | is_balanced(x)
