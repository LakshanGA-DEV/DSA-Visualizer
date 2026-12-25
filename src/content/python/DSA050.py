#@ plane points; at=target,look; mark=best; done=seen; lines=cuts; title=Map (green = visited)
#@ stat best:best, distance:round(best_d, 2), visited:len(seen), points:len(points)
#$ average O(log n) in few dimensions ; O(n)
from math import dist

def build(points, axis=0, box=(0, 0, 10, 10)):  #-
    if not points:
        return None
    points = sorted(points, key=lambda p: p[axis])
    m = len(points) // 2
    p = points[m]
    x1, y1, x2, y2 = box
    if axis == 0:
        cuts.append(((p[0], y1), (p[0], y2)))
        a, b = (x1, y1, p[0], y2), (p[0], y1, x2, y2)
    else:
        cuts.append(((x1, p[1]), (x2, p[1])))
        a, b = (x1, y1, x2, p[1]), (x1, p[1], x2, y2)
    return p, axis, build(points[:m], 1 - axis, a), build(points[m + 1:], 1 - axis, b)

def nearest(node):
    global best, best_d, look
    if node is None:
        return
    look, axis, low, high = node
    p = look
    seen.append(p)
    if dist(p, target) < best_d:  #: {p} is closer than anything before || {p} is not closer than {best}
        best, best_d = p, dist(p, target)
    first, other = (low, high) if target[axis] < p[axis] else (high, low)
    nearest(first)
    gap = abs(target[axis] - p[axis])
    if other and gap < best_d:  #: The line through {p} is only {gap} away: check the other side too || Nothing beyond {p} can be closer than {best}: skip that side
        nearest(other)

points = [(2, 3), (5, 4), (9, 6), (4, 7), (8, 1), (7, 2), (1, 9), (6, 8)]
qx = 9  #? Query x 0..10
qy = 3  #? Query y 0..10
cuts, seen, best, look = [], [], None, None
best_d = float("inf")
target = (qx, qy)
tree = build(points)  #: Every line cuts one region at its middle point
nearest(tree)
print("nearest to", target, "is", best, "at distance", round(best_d, 2))
print("visited", len(seen), "of", len(points), "points")
print("check by brute force:", min(dist(p, target) for p in points) == best_d)
