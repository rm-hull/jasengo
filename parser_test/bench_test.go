package parser

import (
	"fmt"
	"strings"
	"testing"

	"github.com/rm-hull/jasengo/parser"
)

// BenchmarkSyslogParse benchmarks parsing a single syslog line.
func BenchmarkSyslogParse(b *testing.B) {
	input := "Jun 14 15:16:01 combo sshd(pam_unix)[19939]: authentication failure; logname= uid=0 euid=0 tty=NODEVssh ruser= rhost=218.188.2.4"
	for b.Loop() {
		st := parser.NewState(parser.NewReader(strings.NewReader(input), -1))
		_ = syslogP(st)
	}
}

// BenchmarkSyslogMultipleLines benchmarks parsing multiple syslog lines.
func BenchmarkSyslogMultipleLines(b *testing.B) {
	input := `Jun 14 15:16:01 combo sshd(pam_unix)[19939]: authentication failure; logname= uid=0 euid=0 tty=NODEVssh ruser= rhost=218.188.2.4
Jun 14 15:16:02 combo sshd(pam_unix)[19937]: check pass; user unknown
Jun 14 15:16:02 combo sshd(pam_unix)[19937]: authentication failure; logname= uid=0 euid=0 tty=NODEVssh ruser= rhost=218.188.2.4`
	for b.Loop() {
		st := parser.NewState(parser.NewReader(strings.NewReader(input), -1))
		_ = syslogP(st)
		_ = syslogP(st)
		_ = syslogP(st)
	}
}

// BenchmarkEvaluateExpr benchmarks parsing and evaluating an arithmetic expression.
func BenchmarkEvaluateExpr(b *testing.B) {
	input := "1 + 2 * 3 - 4 / 2"
	for b.Loop() {
		_, _, _ = parser.Run(expr, input)
	}
}

// BenchmarkEvaluateExprComplex benchmarks a more complex arithmetic expression.
func BenchmarkEvaluateExprComplex(b *testing.B) {
	input := "1 + 2 - 3 * 4 / 2 + 5 * 6 - 7"
	for b.Loop() {
		_, _, _ = parser.Run(expr, input)
	}
}

// BenchmarkEvaluateExprWhitespaceScaling compares spaced and unspaced
// expressions at sizes from the upstream whitespace performance report.
func BenchmarkEvaluateExprWhitespaceScaling(b *testing.B) {
	for _, terms := range []int{16, 50, 200} {
		for _, tc := range []struct {
			name     string
			operator string
		}{{"Spaced", " + "}, {"Unspaced", "+"}} {
			b.Run(fmt.Sprintf("%s/%d", tc.name, terms), func(b *testing.B) {
				input := strings.Repeat("1"+tc.operator, terms-1) + "1"
				value, _, err := parser.Run(expr, input)
				if err != nil || value != terms {
					b.Fatalf("parse %d-term expression: value=%d, err=%v", terms, value, err)
				}
				for b.Loop() {
					_, _, _ = parser.Run(expr, input)
				}
			})
		}
	}
}

// BenchmarkParseAttributes benchmarks parsing syslog attributes.
func BenchmarkParseAttributes(b *testing.B) {
	input := "logname=john uid=1000 euid=1000 tty=/dev/pts/0 ruser= rhost=localhost user=john"
	for b.Loop() {
		_, _, _ = parser.Run(attributesP, input)
	}
}

// BenchmarkParseDates benchmarks parsing date strings.
func BenchmarkParseDates(b *testing.B) {
	input := "Jun 14 15:16:01"
	for b.Loop() {
		_, _, _ = parser.Run(dateTimeP, input)
	}
}
