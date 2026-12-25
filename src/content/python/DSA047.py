#@ tree trie; path=path; title=Trie (green = a word ends here)
#@ array list(word); at=i; title=Current word
#$ O(length of the word) ; O(all letters)
END = "$"

def insert(trie, word):
    node, path = trie, [trie]
    for i in range(len(word)):
        ch = word[i]
        if ch not in node:  #: '{ch}' is new here: create a node || '{ch}' exists already: share it
            node[ch] = {}
        node = node[ch]
        path.append(node)
    node[END] = True  #: Mark the end of '{word}'

def complete(trie, prefix):
    node = trie
    for ch in prefix:
        if ch not in node:  #: Nothing begins like this || Follow '{ch}'
            return []
        node = node[ch]
    found = []
    def collect(node, text):
        if END in node:  #: '{text}' is a word || '{text}' is only a beginning
            found.append(text)
        for ch in sorted(k for k in node if k != END):
            collect(node[ch], text + ch)
    collect(node, prefix)
    return found

trie = {}
words = ["cat", "car", "card", "dog"]  #? Words
prefix = "ca"  #? Complete this
for word in words:
    insert(trie, word)
print(prefix, "->", complete(trie, prefix))
