#@ graph graph; at=task; done=order; a=list(ready); sub=waiting_for; directed=1; layout=layers; title=Number = open dependencies
#@ queue ready; title=Ready
#@ array order; title=Order
#$ O(V + E) ; O(V)
from collections import deque

def schedule(graph):
    waiting_for = {v: 0 for v in graph}
    for v in graph:
        for w in graph[v]:
            waiting_for[w] += 1
    ready = deque(v for v in graph if waiting_for[v] == 0)  #: Ready at the start: {list(ready)}
    order = []
    while ready:
        task = ready.popleft()
        order.append(task)  #: Do {task}
        for later in graph[task]:
            waiting_for[later] -= 1
            if waiting_for[later] == 0:  #: {later} has no open dependency left: ready || {later} still waits for {waiting_for[later]} task(s)
                ready.append(later)
    if len(order) < len(graph):  #: Stuck: a cycle blocks the rest || All {len(order)} tasks are in a valid order
        return None
    return order

graph = {"load": ["clean", "schema"], "schema": ["report"], "clean": ["train", "report"], "train": ["eval"], "eval": ["report"], "report": []}
print(schedule(graph))
print("with a cycle:", schedule({"a": ["b"], "b": ["a"]}))
