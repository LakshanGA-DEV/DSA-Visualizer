#@ heap heap; at=i; title=Min-heap
#@ array heap; at=i; title=Stored as an array
#$ push and pop O(log n), top O(1) ; O(n)
def push(heap, x):
    heap.append(x)
    i = len(heap) - 1  #: {x} starts at the end, position {i}
    while i > 0 and heap[(i - 1) // 2] > heap[i]:  #: Parent {heap[(i - 1) // 2]} is larger than {heap[i]}: swap || {heap[i]} has found its place
        parent = (i - 1) // 2
        heap[i], heap[parent] = heap[parent], heap[i]
        i = parent

def pop(heap):
    top, last = heap[0], heap.pop()
    if heap:
        heap[0] = last
        i = 0  #: Took out {top}. The last item {last} moves to the top
        while True:
            kids = [k for k in (2 * i + 1, 2 * i + 2) if k < len(heap)]
            small = min(kids, key=lambda k: heap[k], default=i)
            if heap[small] >= heap[i]:  #: {heap[i]} is not larger than its children || {heap[i]} sinks below {heap[small]}
                break
            heap[i], heap[small] = heap[small], heap[i]
            i = small
    return top

heap = []
items = [5, 9, 3, 2, 1]  #? Items to push
for x in items:
    push(heap, x)
print("heap:", heap)
print("in order:", [pop(heap) for _ in range(len(heap))])
#% push one item ; log n ; list(range(1, n)) | push(x, 0) ; 8,16,32,64,128,256
