#@ buckets self.buckets; at=b; title=Buckets of (key, value)
#@ stat items:self.count, buckets:len(self.buckets)
#$ O(1) average, O(n) worst ; O(n)
class HashMap:
    def __init__(self, size=4):
        self.buckets = [[] for _ in range(size)]
        self.count = 0
    def put(self, key, value):
        b = hash(key) % len(self.buckets)
        for i, (k, v) in enumerate(self.buckets[b]):
            if k == key:  #: Key {key} is already here: replace its value || {k} is another key in the same bucket
                self.buckets[b][i] = (key, value)
                return
        self.buckets[b].append((key, value))  #: Key {key} goes into bucket {b}
        self.count += 1
        if self.count > 1.5 * len(self.buckets):  #: {self.count} items in {len(self.buckets)} buckets is too full
            self.grow()
    def grow(self):
        old = [pair for bucket in self.buckets for pair in bucket]
        self.buckets = [[] for _ in range(2 * len(self.buckets))]
        for k, v in old:
            self.buckets[hash(k) % len(self.buckets)].append((k, v))
        b = None  #: Now {len(self.buckets)} buckets, and every key was placed again
    def get(self, key):
        b = hash(key) % len(self.buckets)
        for k, v in self.buckets[b]:
            if k == key:  #: Found key {key} in bucket {b}: {v} || {k} is not {key}
                return v
        return None  #: Key {key} is not in the map

m = HashMap()
keys = [1, 5, 9, 2, 5, 14, 23, 8]  #? Whole-number keys
for k in keys:
    m.put(k, k * k)
print("get 9:", m.get(9), " get 7:", m.get(7), " items:", m.count)
