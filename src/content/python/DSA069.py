#@ map index; mark=query; title=Index: word → documents
#@ array p; at=i; title=First list
#@ array q; at=j; title=Second list
#@ array both; title=In both
#$ build O(words), AND O(p + q) ; O(words)
docs = {
    1: "a small model",
    2: "training a model",
    3: "training data",
    4: "the training of a large model",
}
query = []
index = {}
for number, text in docs.items():
    for word in set(text.split()):
        index.setdefault(word, []).append(number)
    index = dict(sorted(index.items()))  #: Document {number} is in the index. It knows {len(index)} words

def both_words(p, q):
    i = j = 0
    both = []
    while i < len(p) and j < len(q):
        if p[i] == q[j]:  #: Both lists contain document {p[i]}
            both.append(p[i])
            i += 1
            j += 1
        elif p[i] < q[j]:  #: {p[i]} < {q[j]}: move on in the first list || {p[i]} > {q[j]}: move on in the second list
            i += 1
        else:
            j += 1
    return both

first = "model"  #? First word
second = "training"  #? Second word
query = [first, second]  #: Look up two words: {query}
print(first, "AND", second, "->", both_words(index.get(first, []), index.get(second, [])))
