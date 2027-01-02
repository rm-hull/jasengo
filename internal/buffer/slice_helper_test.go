package buffer

import (
	"testing"

	"github.com/stretchr/testify/assert"
)

func TestSliceStringRingBuffer(t *testing.T) {
	t.Run("Wraparound", func(t *testing.T) {
		rb := NewRingBuffer[rune](4)
		for _, r := range []rune("abé🦊z") {
			rb.Write(r)
		}

		assert.Equal(t, "bé🦊z", SliceStringRingBuffer(rb, rb.Base(), rb.Base()+rb.Length()))
	})

	t.Run("BoundsAndEmptyRange", func(t *testing.T) {
		rb := NewRingBuffer[rune](3)
		for _, r := range []rune("abc") {
			rb.Write(r)
		}

		assert.Equal(t, "abc", SliceStringRingBuffer(rb, -10, 100))
		assert.Empty(t, SliceStringRingBuffer(rb, 1, 1))
		assert.Empty(t, SliceStringRingBuffer(rb, 3, 1))
	})
}

func TestSliceStringUnboundedBuffer(t *testing.T) {
	ub := NewUnboundedBuffer[rune]()
	for _, r := range []rune("Aé🦊") {
		ub.Write(r)
	}

	assert.Equal(t, "é🦊", SliceStringUnboundedBuffer(ub, 1, 3))
	assert.Equal(t, "Aé🦊", SliceStringUnboundedBuffer(ub, -10, 100))
	assert.Empty(t, SliceStringUnboundedBuffer(ub, 2, 1))
}
