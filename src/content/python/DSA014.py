#@ buckets table; at=spot; title=Buckets
#@ stat word, hash:h, bucket:spot, collisions
#$ O(length of the key) ; O(1)
def simple_hash(word):
    return sum(ord(ch) for ch in word)

def better_hash(word):
    h = 0
    for ch in word:
        h = (h * 31 + ord(ch)) % 1_000_003
    return h

def fill(words, hash_fn, size):  #: Fill {size} buckets using {hash_fn.__name__}
    global table, collisions, word, h, spot
    table, collisions = [[] for _ in range(size)], 0
    for word in words:
        h = hash_fn(word)
        spot = h % size
        if table[spot]:  #: Collision: '{word}' also lands in bucket {spot} || '{word}' → {h} → bucket {spot}
            collisions += 1
        table[spot].append(word)
    return collisions

words = ["listen", "silent", "enlist", "google", "apple"]  #? Words
size = 7  #? Buckets 2..16
print("simple rule:", fill(words, simple_hash, size), "collisions")
print("better rule:", fill(words, better_hash, size), "collisions")
