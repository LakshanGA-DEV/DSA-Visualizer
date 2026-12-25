#@ array list(text); at=i; title=Characters
#@ array [f"{b:02x}" for b in data]; title=Bytes in UTF-8 (hexadecimal); done=len(data)
#@ table rows; cols=character|code point|bytes|hex; title=Each character
#$ O(n) ; O(n)
text = "Aé🙂"  #? Text
data = b""
rows = []
for i in range(len(text)):
    ch = text[i]
    piece = ch.encode("utf-8")  #: '{ch}' is code point {ord(ch)} and needs {len(piece)} byte(s)
    data += piece
    rows.append((ch, ord(ch), len(piece), piece.hex()))  #: Its bytes are {piece.hex()}
print("characters:", len(text), " bytes:", len(data))
print("decoded again:", data.decode("utf-8") == text)
wrong = data.decode("latin-1")  #: Decoding with the wrong table gives nonsense
print("same length with latin-1?", len(wrong) == len(text))
