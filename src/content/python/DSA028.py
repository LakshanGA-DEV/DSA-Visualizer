#@ array buf; at=head,write; title=Buffer
#@ stat size, capacity:len(buf)
#$ O(1) ; O(capacity)
class RingBuffer:
    def __init__(self, capacity):
        self.buf, self.head, self.size = [None] * capacity, 0, 0

    def put(self, x):
        if self.size == len(self.buf):  #: The buffer is full. {x} is refused || There is room for {x}
            return False
        write = (self.head + self.size) % len(self.buf)
        self.buf[write] = x
        self.size += 1
        look(write)  #: {x} goes to ({self.head} + {self.size - 1}) % {len(self.buf)} = {write}
        return True

    def get(self):
        if self.size == 0:
            return None
        x, self.buf[self.head] = self.buf[self.head], None
        self.head = (self.head + 1) % len(self.buf)
        self.size -= 1
        look(None)  #: Took out {x}. The oldest is now at {self.head}
        return x

def look(at):  #-
    global buf, head, size, write
    buf, head, size, write = list(ring.buf), ring.head, ring.size, at

capacity = 4  #? Capacity 2..8
ring = RingBuffer(capacity)
for x in "ABCDE":
    print("put", x, ring.put(x))
print("get", ring.get(), ring.get())
print("put F", ring.put("F"), " put G", ring.put("G"))
