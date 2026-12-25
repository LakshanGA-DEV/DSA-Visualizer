#@ map cache.items; at=key; title=Cache: oldest first, newest last
#@ stat hits, misses, capacity:cache.capacity
#$ O(1) per operation ; O(capacity)
from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.items = OrderedDict()

    def get(self, key):
        if key not in self.items:  #: Miss: {key} is not in the cache || Hit: {key} is in the cache
            return None
        self.items.move_to_end(key)  #: {key} was just used, so it moves to the newest end
        return self.items[key]

    def put(self, key, value):
        self.items[key] = value
        self.items.move_to_end(key)  #: {key} is stored as the newest entry
        if len(self.items) > self.capacity:  #: Too many entries: {len(self.items)} of {self.capacity} || {len(self.items)} of {self.capacity} places used
            old, _ = self.items.popitem(last=False)  #: Drop {old}, unused for the longest time

capacity = 2  #? Capacity 1..5
requests = ["A", "B", "A", "C", "B", "A"]  #? Requested pages
cache = LRUCache(capacity)
hits = misses = 0
for key in requests:
    if cache.get(key) is None:
        misses += 1
        cache.put(key, f"page {key}")
    else:
        hits += 1
print("hits:", hits, " misses:", misses, " in cache:", list(cache.items))
