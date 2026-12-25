#@ graph graph; at=v; done=[v for v in color if color[v] == "black"]; a=[v for v in color if color[v] == "grey"]; path=cycle; directed=1; title=Violet = on the current path, green = finished
#@ stack trail; title=Current path
#$ O(V + E) ; O(V)
def find_cycle(graph):
    color = {v: "white" for v in graph}
    trail = []
    def visit(v):
        color[v] = "grey"
        trail.append(v)  #: Enter {v}. It is on the current path
        for w in graph[v]:
            if color[w] == "grey":  #: {v} → {w} leads back into the current path! || {w} is {color[w]}, no cycle here
                return trail[trail.index(w):] + [w]
            if color[w] == "white":
                found = visit(w)
                if found:
                    return found
        color[v] = "black"  #: {v} is finished, everything behind it is safe
        trail.pop()
    for v in graph:
        if color[v] == "white":
            cycle = visit(v)
            if cycle:
                return cycle  #: Cycle: {" → ".join(cycle)}
    return None  #: No cycle. This is a DAG

broken = True  #? Add the edge report → train: True|False
graph = {"load": ["clean"], "clean": ["train", "report"], "train": ["eval"], "eval": ["report"], "report": []}
if broken:
    graph["report"].append("train")
print("cycle:", find_cycle(graph))
