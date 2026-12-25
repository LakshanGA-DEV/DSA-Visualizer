#@ queue waiting; title=Waiting jobs (front is left)
#@ lanes bars; now=clock; title=Worker; unit=time
#@ table log; cols=job|arrived|started|waited; title=Finished
#$ O(1) per operation ; O(waiting jobs)
from collections import deque

arrivals = [("A", 0), ("B", 1), ("C", 1), ("D", 2)]
service = 2  #? Time per job 1..4
waiting, bars, log = deque(), [], []
clock = i = 0
while i < len(arrivals) or waiting:
    while i < len(arrivals) and arrivals[i][1] <= clock:
        waiting.append(arrivals[i])  #: Job {arrivals[i][0]} joins at the back
        i += 1
    if not waiting:  #: Nothing to do at time {clock} || {len(waiting)} job(s) waiting
        clock += 1
        continue
    name, arrived = waiting.popleft()  #: Time {clock}: take {name} from the front
    log.append((name, arrived, clock, clock - arrived))
    bars.append(("worker", clock, clock + service, name))
    clock += service  #: {name} is finished at {clock}
for row in log:
    print("job %s arrived %d started %d waited %d" % row)
