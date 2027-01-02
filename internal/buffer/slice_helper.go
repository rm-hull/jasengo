package buffer

import "strings"

// SliceStringRingBuffer returns a string from a ring buffer of runes.
func SliceStringRingBuffer(rb *RingBuffer[rune], from, to int) string {
	first, second := rb.segments(from, to)
	count := len(first) + len(second)
	if count == 0 {
		return ""
	}

	var sb strings.Builder
	sb.Grow(count)
	for _, r := range first {
		sb.WriteRune(r)
	}
	for _, r := range second {
		sb.WriteRune(r)
	}
	return sb.String()
}

// SliceStringUnboundedBuffer returns a string from an unbounded buffer of runes.
func SliceStringUnboundedBuffer(ub *UnboundedBuffer[rune], from, to int) string {
	if from < 0 {
		from = 0
	}
	if to > len(ub.buffer) {
		to = len(ub.buffer)
	}
	if from >= to {
		return ""
	}
	return string(ub.buffer[from:to])
}
