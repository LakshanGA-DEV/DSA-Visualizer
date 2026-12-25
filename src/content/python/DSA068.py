#@ array list(text); at=i; range=i - k,i; title=Text
#@ array list(pattern); at=k; done=k; title=Pattern (green = matched)
#@ array fail; title=fail table
#$ O(n + m) ; O(m)
def build_table(pattern):
    fail, k = [0], 0
    for i in range(1, len(pattern)):
        while k and pattern[i] != pattern[k]:
            k = fail[k - 1]
        if pattern[i] == pattern[k]:
            k += 1
        fail.append(k)
    return fail  #: Table for '{pattern}': {fail}

def find_all(text, pattern):
    fail, hits, k = build_table(pattern), [], 0
    for i in range(len(text)):
        while k and text[i] != pattern[k]:  #: '{text[i]}' ≠ '{pattern[k]}': fall back from {k} to {fail[k - 1]} matched letters
            k = fail[k - 1]
        if text[i] == pattern[k]:  #: '{text[i]}' matches || '{text[i]}' does not start the pattern
            k += 1
        if k == len(pattern):  #: All {k} letters match: found at position {i - k + 1}
            hits.append(i - k + 1)
            k = fail[k - 1]
    return hits

text = "abababcab"  #? Text
pattern = "ababc"  #? Pattern
i = k = None
print("found at:", find_all(text, pattern))
print("aa in aaaa:", find_all("aaaa", "aa"))
#% KMP ; n ; "a" * n | find_all(x, "aaab")
#% simple search ; n ; "a" * n | simple(x, "aaab")

def simple(text, pattern):
    hits = []
    for i in range(len(text) - len(pattern) + 1):
        j = 0
        while j < len(pattern) and text[i + j] == pattern[j]:
            j += 1
        if j == len(pattern):
            hits.append(i)
    return hits
