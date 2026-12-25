#@ bars temps; at=today; mark=waiting; done=[]; title=Temperatures (gold = still waiting)
#@ stack [f"day {d}: {temps[d]}" for d in waiting]; title=Waiting days
#@ array wait; title=Days until it is warmer
#$ O(n) ; O(n)
def days_until_warmer(temps):
    wait = [0] * len(temps)
    waiting = []
    for today in range(len(temps)):
        while waiting and temps[waiting[-1]] < temps[today]:  #: {temps[today]}° beats day {waiting[-1]} ({temps[waiting[-1]]}°) || Nobody else on the stack is colder than {temps[today]}°
            day = waiting.pop()
            wait[day] = today - day  #: Day {day} waited {wait[day]} day(s)
        waiting.append(today)  #: Day {today} now waits for something warmer
    return wait  #: Days still on the stack never see a warmer day

temps = [20, 18, 17, 21, 19, 24]  #? Temperatures
print(days_until_warmer(temps))
#% monotonic stack ; n ; list(range(n, 0, -1)) | days_until_warmer(x)
