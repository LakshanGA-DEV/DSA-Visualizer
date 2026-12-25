#@ bits rights:rights, mask:mask, 10 & 12:both, 10 | 12:either, 10 ^ 12:differ; width=5; title=Bits
#$ O(1) ; O(1)
READ, WRITE, RUN = 1 << 0, 1 << 1, 1 << 2
rights = READ | RUN  #: read + run: bits 0 and 2 are on, the number is {rights}
mask = WRITE  #: The mask for "write" is bit 1: {mask}
print("may write:", bool(rights & mask))
rights |= WRITE  #: OR turns write on: {rights}
rights ^= RUN  #: XOR flips run: {rights}
rights &= ~READ  #: AND with the inverse turns read off: {rights}
print("rights now:", rights, bin(rights))
both = 10 & 12  #: 1010 AND 1100: 1 only where both have a 1
either = 10 | 12  #: 1010 OR 1100: 1 where at least one has a 1
differ = 10 ^ 12  #: 1010 XOR 1100: 1 where they differ

def count_ones(x):
    ones = 0
    while x:
        x &= x - 1
        ones += 1
    return ones

def lonely(nums):
    result = 0
    for x in nums:
        result ^= x
    return result

print("ones in 29:", count_ones(29), " 16 is a power of two:", 16 & 15 == 0)
print("the number without a partner:", lonely([4, 1, 2, 1, 2]))
