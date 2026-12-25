#@ array scores; at=i; done=i; title=Scores arriving
#@ heap podium; title=Heap of the best k (weakest on top)
#$ O(n log k) ; O(k)
import heapq

def top_k(scores, k):
    podium = []
    for i in range(len(scores)):
        x = scores[i]
        if len(podium) < k:  #: There is still a free place: {x} joins || The podium is full. Its weakest is {podium[0]}
            heapq.heappush(podium, x)
        elif x > podium[0]:  #: {x} beats the weakest, {podium[0]} || {x} is not better than {podium[0]}. Ignore it
            heapq.heapreplace(podium, x)  #: {x} is in. The weakest is now {podium[0]}
    return sorted(podium, reverse=True)

scores = [4, 9, 2, 7, 5, 8, 1]  #? Scores
k = 3  #? k 1..5
print("best", k, ":", top_k(scores, k))

items = [("intro to ML", 0.61), ("deep learning", 0.93), ("cooking", 0.12), ("transformers", 0.88)]
for title, score in heapq.nlargest(2, items, key=lambda item: item[1]):
    print(f"{score:.2f} {title}")
#% heap of 3 ; n ; [(k * 37) % 101 for k in range(n)] | top_k(x, 3)
