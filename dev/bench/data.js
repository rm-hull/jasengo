window.BENCHMARK_DATA = {
  "lastUpdate": 1798917238069,
  "repoUrl": "https://github.com/rm-hull/jasengo",
  "entries": {
    "jasengo benchmark": [
      {
        "commit": {
          "author": {
            "email": "rm_hull@yahoo.co.uk",
            "name": "Richard Hull",
            "username": "rm-hull"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ca7751f014cb6900d3e414ad3207be854ac45e11",
          "message": "Add comprehensive benchmark test suite for performance analysis (#26)\n\n* Add comprehensive benchmark test suite for performance analysis\n\nAdd benchmark tests covering:\n- Reader operations (Read, Checkpoint, Rollback, Slice, Remaining)\n- Basic parsers (Char, Digit, Satisfy, OneOf, Whitespace, StringP)\n- Combinators (Many, Many1, Choice, Map, Bind, Sequence, Optional, SepBy, ChainL)\n- Regex parsing (simple and complex patterns)\n- Buffer operations (RingBuffer and UnboundedBuffer write/read/slice)\n- Location tracking overhead\n- Error creation and pickBestError\n- Integration tests (syslog parsing, arithmetic expression evaluation)\n\nThese benchmarks establish baseline performance metrics for identifying\nand measuring the impact of future optimizations.\n\n* Add benchmark workflow to CI\n\nAdd a benchmark job to the build workflow that:\n- Runs all benchmarks across parser, buffer, and parser_test packages\n- Stores results using benchmark-action/github-action-benchmark\n- Generates charts for tracking performance over time\n- Comments on PRs with benchmark results\n- Alerts on significant performance regressions (150% threshold)\n\nThis mirrors the benchmark workflow from the dot-block project.\n\n* Fix errcheck lint errors in benchmark tests\n\n- Add explicit error handling for Read/Rollback calls in benchmarks\n- Add explicit return value handling for parser.Run calls\n- Add explicit return value handling for pickBestError calls\n\n* Update benchmarks to use b.Loop() (Go 1.24+)\n\nReplace traditional for i := 0; i < b.N; i++ loops with b.Loop() for:\n- Better timer management (automatic reset on first call, stop on exit)\n- More robust benchmark execution\n- Alignment with modern Go benchmarking practices\n\nFiles updated:\n- internal/buffer/bench_test.go\n- parser/bench_test.go\n- parser_test/bench_test.go\n\n* Remove redundant b.ResetTimer() calls\n\nb.Loop() automatically resets the timer on first call, making explicit\nb.ResetTimer() calls before the loop redundant. Removed from all benchmarks\nthat only had setup code before the loop.\n\nKept b.StopTimer()/b.StartTimer() in benchmarks that need to exclude\nparts of the loop body from timing (e.g., BenchmarkReaderRead,\nBenchmarkReaderRemaining, BenchmarkLocationTracking).\n\n* Add benchmarking documentation to README\n\nAdd comprehensive documentation for running and understanding benchmarks:\n- Instructions for running all benchmarks and specific benchmarks\n- List of benchmark categories with descriptions\n- Information about CI benchmark tracking and performance charts",
          "timestamp": "2026-07-27T22:56:59+01:00",
          "tree_id": "a94926814ab2ec597ed4b93b633aa49ec1cdf70a",
          "url": "https://github.com/rm-hull/jasengo/commit/ca7751f014cb6900d3e414ad3207be854ac45e11"
        },
        "date": 1785189592612,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser)",
            "value": 182314,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "6240 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 182314,
            "unit": "ns/op",
            "extra": "6240 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "6240 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "6240 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser)",
            "value": 205222,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5968 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 205222,
            "unit": "ns/op",
            "extra": "5968 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5968 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5968 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser)",
            "value": 193.8,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "6181068 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 193.8,
            "unit": "ns/op",
            "extra": "6181068 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "6181068 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "6181068 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser)",
            "value": 646,
            "unit": "ns/op\t     528 B/op\t       2 allocs/op",
            "extra": "1908556 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 646,
            "unit": "ns/op",
            "extra": "1908556 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 528,
            "unit": "B/op",
            "extra": "1908556 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "1908556 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser)",
            "value": 71063,
            "unit": "ns/op\t   61440 B/op\t       2 allocs/op",
            "extra": "16785 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 71063,
            "unit": "ns/op",
            "extra": "16785 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 61440,
            "unit": "B/op",
            "extra": "16785 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "16785 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser)",
            "value": 9926,
            "unit": "ns/op\t   17248 B/op\t      17 allocs/op",
            "extra": "118708 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9926,
            "unit": "ns/op",
            "extra": "118708 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17248,
            "unit": "B/op",
            "extra": "118708 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "118708 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser)",
            "value": 10219,
            "unit": "ns/op\t   17248 B/op\t      17 allocs/op",
            "extra": "115040 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10219,
            "unit": "ns/op",
            "extra": "115040 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17248,
            "unit": "B/op",
            "extra": "115040 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "115040 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser)",
            "value": 9047,
            "unit": "ns/op\t   17248 B/op\t      17 allocs/op",
            "extra": "130568 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9047,
            "unit": "ns/op",
            "extra": "130568 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17248,
            "unit": "B/op",
            "extra": "130568 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "130568 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser)",
            "value": 10398,
            "unit": "ns/op\t   17248 B/op\t      17 allocs/op",
            "extra": "117157 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10398,
            "unit": "ns/op",
            "extra": "117157 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17248,
            "unit": "B/op",
            "extra": "117157 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "117157 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser)",
            "value": 10244,
            "unit": "ns/op\t   17248 B/op\t      17 allocs/op",
            "extra": "114266 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10244,
            "unit": "ns/op",
            "extra": "114266 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17248,
            "unit": "B/op",
            "extra": "114266 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "114266 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser)",
            "value": 16577,
            "unit": "ns/op\t   25584 B/op\t      23 allocs/op",
            "extra": "73887 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 16577,
            "unit": "ns/op",
            "extra": "73887 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 25584,
            "unit": "B/op",
            "extra": "73887 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 23,
            "unit": "allocs/op",
            "extra": "73887 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser)",
            "value": 10406,
            "unit": "ns/op\t   17336 B/op\t      20 allocs/op",
            "extra": "116216 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10406,
            "unit": "ns/op",
            "extra": "116216 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17336,
            "unit": "B/op",
            "extra": "116216 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "116216 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser)",
            "value": 40393,
            "unit": "ns/op\t   30280 B/op\t      31 allocs/op",
            "extra": "29479 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 40393,
            "unit": "ns/op",
            "extra": "29479 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 30280,
            "unit": "B/op",
            "extra": "29479 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 31,
            "unit": "allocs/op",
            "extra": "29479 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser)",
            "value": 10688,
            "unit": "ns/op\t   17488 B/op\t      23 allocs/op",
            "extra": "113223 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10688,
            "unit": "ns/op",
            "extra": "113223 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17488,
            "unit": "B/op",
            "extra": "113223 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 23,
            "unit": "allocs/op",
            "extra": "113223 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser)",
            "value": 10310,
            "unit": "ns/op\t   17248 B/op\t      17 allocs/op",
            "extra": "119353 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10310,
            "unit": "ns/op",
            "extra": "119353 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17248,
            "unit": "B/op",
            "extra": "119353 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "119353 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser)",
            "value": 10554,
            "unit": "ns/op\t   17312 B/op\t      21 allocs/op",
            "extra": "113618 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10554,
            "unit": "ns/op",
            "extra": "113618 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17312,
            "unit": "B/op",
            "extra": "113618 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "113618 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser)",
            "value": 10622,
            "unit": "ns/op\t   17488 B/op\t      21 allocs/op",
            "extra": "113350 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10622,
            "unit": "ns/op",
            "extra": "113350 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17488,
            "unit": "B/op",
            "extra": "113350 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "113350 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser)",
            "value": 18239,
            "unit": "ns/op\t   23576 B/op\t      20 allocs/op",
            "extra": "65533 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 18239,
            "unit": "ns/op",
            "extra": "65533 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 23576,
            "unit": "B/op",
            "extra": "65533 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "65533 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser)",
            "value": 19794,
            "unit": "ns/op\t   24239 B/op\t      20 allocs/op",
            "extra": "60788 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 19794,
            "unit": "ns/op",
            "extra": "60788 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 24239,
            "unit": "B/op",
            "extra": "60788 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "60788 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser)",
            "value": 10798,
            "unit": "ns/op\t   17408 B/op\t      22 allocs/op",
            "extra": "108634 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10798,
            "unit": "ns/op",
            "extra": "108634 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17408,
            "unit": "B/op",
            "extra": "108634 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 22,
            "unit": "allocs/op",
            "extra": "108634 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser)",
            "value": 10713,
            "unit": "ns/op\t   17392 B/op\t      21 allocs/op",
            "extra": "112422 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10713,
            "unit": "ns/op",
            "extra": "112422 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17392,
            "unit": "B/op",
            "extra": "112422 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "112422 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser)",
            "value": 10392,
            "unit": "ns/op\t   17256 B/op\t      18 allocs/op",
            "extra": "116004 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10392,
            "unit": "ns/op",
            "extra": "116004 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17256,
            "unit": "B/op",
            "extra": "116004 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "116004 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser)",
            "value": 17123,
            "unit": "ns/op\t   25648 B/op\t      25 allocs/op",
            "extra": "69248 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 17123,
            "unit": "ns/op",
            "extra": "69248 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 25648,
            "unit": "B/op",
            "extra": "69248 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "69248 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser)",
            "value": 43265,
            "unit": "ns/op\t   44733 B/op\t      73 allocs/op",
            "extra": "27709 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 43265,
            "unit": "ns/op",
            "extra": "27709 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 44733,
            "unit": "B/op",
            "extra": "27709 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 73,
            "unit": "allocs/op",
            "extra": "27709 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser)",
            "value": 10521,
            "unit": "ns/op\t   17392 B/op\t      20 allocs/op",
            "extra": "109970 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10521,
            "unit": "ns/op",
            "extra": "109970 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17392,
            "unit": "B/op",
            "extra": "109970 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "109970 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser)",
            "value": 10387,
            "unit": "ns/op\t   17328 B/op\t      19 allocs/op",
            "extra": "115510 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10387,
            "unit": "ns/op",
            "extra": "115510 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17328,
            "unit": "B/op",
            "extra": "115510 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 19,
            "unit": "allocs/op",
            "extra": "115510 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser)",
            "value": 10448,
            "unit": "ns/op\t   17312 B/op\t      18 allocs/op",
            "extra": "115882 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10448,
            "unit": "ns/op",
            "extra": "115882 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17312,
            "unit": "B/op",
            "extra": "115882 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "115882 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser)",
            "value": 3298,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "348039 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 3298,
            "unit": "ns/op",
            "extra": "348039 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "348039 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "348039 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser)",
            "value": 35.61,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "32071138 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 35.61,
            "unit": "ns/op",
            "extra": "32071138 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "32071138 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "32071138 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser)",
            "value": 2.808,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "427233495 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 2.808,
            "unit": "ns/op",
            "extra": "427233495 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "427233495 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "427233495 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser)",
            "value": 1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser)",
            "value": 1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 4.545,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "263801431 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 4.545,
            "unit": "ns/op",
            "extra": "263801431 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "263801431 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "263801431 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 3.123,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "384378194 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 3.123,
            "unit": "ns/op",
            "extra": "384378194 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "384378194 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "384378194 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 92.94,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "12872362 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 92.94,
            "unit": "ns/op",
            "extra": "12872362 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "12872362 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "12872362 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 96,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "12382142 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 96,
            "unit": "ns/op",
            "extra": "12382142 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "12382142 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "12382142 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 5.066,
            "unit": "ns/op\t      20 B/op\t       0 allocs/op",
            "extra": "225400290 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 5.066,
            "unit": "ns/op",
            "extra": "225400290 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 20,
            "unit": "B/op",
            "extra": "225400290 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "225400290 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 2.182,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "548220429 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 2.182,
            "unit": "ns/op",
            "extra": "548220429 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "548220429 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "548220429 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 110.9,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "10695798 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 110.9,
            "unit": "ns/op",
            "extra": "10695798 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "10695798 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "10695798 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 28721,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "42277 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 28721,
            "unit": "ns/op",
            "extra": "42277 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "42277 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "42277 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test)",
            "value": 66790,
            "unit": "ns/op\t   33878 B/op\t     840 allocs/op",
            "extra": "17888 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 66790,
            "unit": "ns/op",
            "extra": "17888 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 33878,
            "unit": "B/op",
            "extra": "17888 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 840,
            "unit": "allocs/op",
            "extra": "17888 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test)",
            "value": 188830,
            "unit": "ns/op\t   92303 B/op\t    2245 allocs/op",
            "extra": "6331 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 188830,
            "unit": "ns/op",
            "extra": "6331 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 92303,
            "unit": "B/op",
            "extra": "6331 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 2245,
            "unit": "allocs/op",
            "extra": "6331 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test)",
            "value": 7804,
            "unit": "ns/op\t    7728 B/op\t     117 allocs/op",
            "extra": "152752 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 7804,
            "unit": "ns/op",
            "extra": "152752 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 7728,
            "unit": "B/op",
            "extra": "152752 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 117,
            "unit": "allocs/op",
            "extra": "152752 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test)",
            "value": 11659,
            "unit": "ns/op\t    9544 B/op\t     179 allocs/op",
            "extra": "102771 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 11659,
            "unit": "ns/op",
            "extra": "102771 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 9544,
            "unit": "B/op",
            "extra": "102771 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 179,
            "unit": "allocs/op",
            "extra": "102771 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test)",
            "value": 12996,
            "unit": "ns/op\t   10504 B/op\t     179 allocs/op",
            "extra": "92348 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 12996,
            "unit": "ns/op",
            "extra": "92348 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 10504,
            "unit": "B/op",
            "extra": "92348 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 179,
            "unit": "allocs/op",
            "extra": "92348 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test)",
            "value": 6002,
            "unit": "ns/op\t    6548 B/op\t      77 allocs/op",
            "extra": "196364 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 6002,
            "unit": "ns/op",
            "extra": "196364 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 6548,
            "unit": "B/op",
            "extra": "196364 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 77,
            "unit": "allocs/op",
            "extra": "196364 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "rm_hull@yahoo.co.uk",
            "name": "Richard Hull",
            "username": "rm-hull"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e627daa8a991f9cfc48ce35447377d8447610afa",
          "message": "perf: Reduce string and slice allocations (#21) (#27)\n\n* Add comprehensive benchmark test suite for performance analysis\n\nAdd benchmark tests covering:\n- Reader operations (Read, Checkpoint, Rollback, Slice, Remaining)\n- Basic parsers (Char, Digit, Satisfy, OneOf, Whitespace, StringP)\n- Combinators (Many, Many1, Choice, Map, Bind, Sequence, Optional, SepBy, ChainL)\n- Regex parsing (simple and complex patterns)\n- Buffer operations (RingBuffer and UnboundedBuffer write/read/slice)\n- Location tracking overhead\n- Error creation and pickBestError\n- Integration tests (syslog parsing, arithmetic expression evaluation)\n\nThese benchmarks establish baseline performance metrics for identifying\nand measuring the impact of future optimizations.\n\n* Add benchmark workflow to CI\n\nAdd a benchmark job to the build workflow that:\n- Runs all benchmarks across parser, buffer, and parser_test packages\n- Stores results using benchmark-action/github-action-benchmark\n- Generates charts for tracking performance over time\n- Comments on PRs with benchmark results\n- Alerts on significant performance regressions (150% threshold)\n\nThis mirrors the benchmark workflow from the dot-block project.\n\n* Fix errcheck lint errors in benchmark tests\n\n- Add explicit error handling for Read/Rollback calls in benchmarks\n- Add explicit return value handling for parser.Run calls\n- Add explicit return value handling for pickBestError calls\n\n* Update benchmarks to use b.Loop() (Go 1.24+)\n\nReplace traditional for i := 0; i < b.N; i++ loops with b.Loop() for:\n- Better timer management (automatic reset on first call, stop on exit)\n- More robust benchmark execution\n- Alignment with modern Go benchmarking practices\n\nFiles updated:\n- internal/buffer/bench_test.go\n- parser/bench_test.go\n- parser_test/bench_test.go\n\n* Remove redundant b.ResetTimer() calls\n\nb.Loop() automatically resets the timer on first call, making explicit\nb.ResetTimer() calls before the loop redundant. Removed from all benchmarks\nthat only had setup code before the loop.\n\nKept b.StopTimer()/b.StartTimer() in benchmarks that need to exclude\nparts of the loop body from timing (e.g., BenchmarkReaderRead,\nBenchmarkReaderRemaining, BenchmarkLocationTracking).\n\n* Add benchmarking documentation to README\n\nAdd comprehensive documentation for running and understanding benchmarks:\n- Instructions for running all benchmarks and specific benchmarks\n- List of benchmark categories with descriptions\n- Information about CI benchmark tracking and performance charts\n\n* perf: Reduce string and slice allocations (#21)\n\nOptimize Sequence and SepBy1 combinators to pre-allocate result slices\nwith exact capacity, reducing GC pressure and improving throughput.\n\nChanges:\n- Sequence: pre-allocate results slice with capacity = len(ps)\n- SepBy1: pre-allocate result slice with capacity = len(rest)+1\n\nBenchmark improvements:\n- Sequence: 21→17 allocs, 17488→17248 B/op\n- SyslogParse: 840→828 allocs\n- ParseAttributes: 179→165 allocs, 10504→10056 B/op\n- ParseDates: 77→72 allocs, 6571→6361 B/op\n\nNote: Many pre-allocation was attempted but reverted as it caused\nregressions in benchmarks with few iterations.",
          "timestamp": "2026-07-27T23:22:14+01:00",
          "tree_id": "20c39e774509fdf0b664670009e44e77537e74f3",
          "url": "https://github.com/rm-hull/jasengo/commit/e627daa8a991f9cfc48ce35447377d8447610afa"
        },
        "date": 1785191077656,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser)",
            "value": 152434,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "7815 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 152434,
            "unit": "ns/op",
            "extra": "7815 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "7815 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7815 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser)",
            "value": 212127,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5997 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 212127,
            "unit": "ns/op",
            "extra": "5997 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5997 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5997 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser)",
            "value": 194.2,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "6172200 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 194.2,
            "unit": "ns/op",
            "extra": "6172200 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "6172200 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "6172200 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser)",
            "value": 629,
            "unit": "ns/op\t     528 B/op\t       2 allocs/op",
            "extra": "1910516 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 629,
            "unit": "ns/op",
            "extra": "1910516 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 528,
            "unit": "B/op",
            "extra": "1910516 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "1910516 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser)",
            "value": 70557,
            "unit": "ns/op\t   61440 B/op\t       2 allocs/op",
            "extra": "16996 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 70557,
            "unit": "ns/op",
            "extra": "16996 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 61440,
            "unit": "B/op",
            "extra": "16996 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "16996 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser)",
            "value": 9798,
            "unit": "ns/op\t   17248 B/op\t      17 allocs/op",
            "extra": "120325 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9798,
            "unit": "ns/op",
            "extra": "120325 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17248,
            "unit": "B/op",
            "extra": "120325 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "120325 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser)",
            "value": 10292,
            "unit": "ns/op\t   17248 B/op\t      17 allocs/op",
            "extra": "114892 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10292,
            "unit": "ns/op",
            "extra": "114892 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17248,
            "unit": "B/op",
            "extra": "114892 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "114892 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser)",
            "value": 8996,
            "unit": "ns/op\t   17248 B/op\t      17 allocs/op",
            "extra": "129048 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8996,
            "unit": "ns/op",
            "extra": "129048 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17248,
            "unit": "B/op",
            "extra": "129048 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "129048 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser)",
            "value": 10463,
            "unit": "ns/op\t   17248 B/op\t      17 allocs/op",
            "extra": "109090 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10463,
            "unit": "ns/op",
            "extra": "109090 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17248,
            "unit": "B/op",
            "extra": "109090 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "109090 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser)",
            "value": 10397,
            "unit": "ns/op\t   17248 B/op\t      17 allocs/op",
            "extra": "119187 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10397,
            "unit": "ns/op",
            "extra": "119187 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17248,
            "unit": "B/op",
            "extra": "119187 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "119187 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser)",
            "value": 16207,
            "unit": "ns/op\t   25584 B/op\t      23 allocs/op",
            "extra": "73254 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 16207,
            "unit": "ns/op",
            "extra": "73254 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 25584,
            "unit": "B/op",
            "extra": "73254 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 23,
            "unit": "allocs/op",
            "extra": "73254 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser)",
            "value": 10460,
            "unit": "ns/op\t   17336 B/op\t      20 allocs/op",
            "extra": "115710 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10460,
            "unit": "ns/op",
            "extra": "115710 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17336,
            "unit": "B/op",
            "extra": "115710 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "115710 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser)",
            "value": 40318,
            "unit": "ns/op\t   30280 B/op\t      31 allocs/op",
            "extra": "29516 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 40318,
            "unit": "ns/op",
            "extra": "29516 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 30280,
            "unit": "B/op",
            "extra": "29516 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 31,
            "unit": "allocs/op",
            "extra": "29516 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser)",
            "value": 10601,
            "unit": "ns/op\t   17488 B/op\t      23 allocs/op",
            "extra": "112124 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10601,
            "unit": "ns/op",
            "extra": "112124 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17488,
            "unit": "B/op",
            "extra": "112124 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 23,
            "unit": "allocs/op",
            "extra": "112124 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser)",
            "value": 10158,
            "unit": "ns/op\t   17248 B/op\t      17 allocs/op",
            "extra": "118219 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10158,
            "unit": "ns/op",
            "extra": "118219 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17248,
            "unit": "B/op",
            "extra": "118219 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "118219 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser)",
            "value": 10513,
            "unit": "ns/op\t   17312 B/op\t      21 allocs/op",
            "extra": "117138 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10513,
            "unit": "ns/op",
            "extra": "117138 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17312,
            "unit": "B/op",
            "extra": "117138 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "117138 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser)",
            "value": 10430,
            "unit": "ns/op\t   17328 B/op\t      18 allocs/op",
            "extra": "116284 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10430,
            "unit": "ns/op",
            "extra": "116284 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17328,
            "unit": "B/op",
            "extra": "116284 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "116284 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser)",
            "value": 18310,
            "unit": "ns/op\t   23594 B/op\t      20 allocs/op",
            "extra": "66218 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 18310,
            "unit": "ns/op",
            "extra": "66218 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 23594,
            "unit": "B/op",
            "extra": "66218 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "66218 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser)",
            "value": 19814,
            "unit": "ns/op\t   24236 B/op\t      20 allocs/op",
            "extra": "60205 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 19814,
            "unit": "ns/op",
            "extra": "60205 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 24236,
            "unit": "B/op",
            "extra": "60205 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "60205 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser)",
            "value": 10618,
            "unit": "ns/op\t   17408 B/op\t      22 allocs/op",
            "extra": "112434 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10618,
            "unit": "ns/op",
            "extra": "112434 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17408,
            "unit": "B/op",
            "extra": "112434 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 22,
            "unit": "allocs/op",
            "extra": "112434 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser)",
            "value": 10593,
            "unit": "ns/op\t   17392 B/op\t      21 allocs/op",
            "extra": "113737 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10593,
            "unit": "ns/op",
            "extra": "113737 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17392,
            "unit": "B/op",
            "extra": "113737 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "113737 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser)",
            "value": 10268,
            "unit": "ns/op\t   17256 B/op\t      18 allocs/op",
            "extra": "117822 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10268,
            "unit": "ns/op",
            "extra": "117822 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17256,
            "unit": "B/op",
            "extra": "117822 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "117822 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser)",
            "value": 17070,
            "unit": "ns/op\t   25648 B/op\t      25 allocs/op",
            "extra": "70744 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 17070,
            "unit": "ns/op",
            "extra": "70744 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 25648,
            "unit": "B/op",
            "extra": "70744 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "70744 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser)",
            "value": 42908,
            "unit": "ns/op\t   44734 B/op\t      73 allocs/op",
            "extra": "27699 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 42908,
            "unit": "ns/op",
            "extra": "27699 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 44734,
            "unit": "B/op",
            "extra": "27699 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 73,
            "unit": "allocs/op",
            "extra": "27699 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser)",
            "value": 10163,
            "unit": "ns/op\t   17392 B/op\t      20 allocs/op",
            "extra": "117280 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10163,
            "unit": "ns/op",
            "extra": "117280 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17392,
            "unit": "B/op",
            "extra": "117280 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "117280 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser)",
            "value": 10320,
            "unit": "ns/op\t   17328 B/op\t      19 allocs/op",
            "extra": "111488 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10320,
            "unit": "ns/op",
            "extra": "111488 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17328,
            "unit": "B/op",
            "extra": "111488 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 19,
            "unit": "allocs/op",
            "extra": "111488 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser)",
            "value": 10365,
            "unit": "ns/op\t   17312 B/op\t      18 allocs/op",
            "extra": "111880 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10365,
            "unit": "ns/op",
            "extra": "111880 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17312,
            "unit": "B/op",
            "extra": "111880 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "111880 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser)",
            "value": 3054,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "414613 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 3054,
            "unit": "ns/op",
            "extra": "414613 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "414613 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "414613 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser)",
            "value": 34.75,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "32308818 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 34.75,
            "unit": "ns/op",
            "extra": "32308818 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "32308818 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "32308818 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser)",
            "value": 2.818,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "427643438 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 2.818,
            "unit": "ns/op",
            "extra": "427643438 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "427643438 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "427643438 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser)",
            "value": 1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser)",
            "value": 1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 4.55,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "263272010 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 4.55,
            "unit": "ns/op",
            "extra": "263272010 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "263272010 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "263272010 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 3.123,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "384587528 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 3.123,
            "unit": "ns/op",
            "extra": "384587528 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "384587528 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "384587528 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 93.41,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "12995414 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 93.41,
            "unit": "ns/op",
            "extra": "12995414 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "12995414 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "12995414 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 92.77,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "12914595 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 92.77,
            "unit": "ns/op",
            "extra": "12914595 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "12914595 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "12914595 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 4.728,
            "unit": "ns/op\t      20 B/op\t       0 allocs/op",
            "extra": "226316047 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 4.728,
            "unit": "ns/op",
            "extra": "226316047 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 20,
            "unit": "B/op",
            "extra": "226316047 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "226316047 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 2.185,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "549025034 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 2.185,
            "unit": "ns/op",
            "extra": "549025034 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "549025034 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "549025034 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 90.87,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "11578603 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 90.87,
            "unit": "ns/op",
            "extra": "11578603 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "11578603 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "11578603 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 28340,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "42316 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 28340,
            "unit": "ns/op",
            "extra": "42316 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "42316 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "42316 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test)",
            "value": 65533,
            "unit": "ns/op\t   34049 B/op\t     828 allocs/op",
            "extra": "18316 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 65533,
            "unit": "ns/op",
            "extra": "18316 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 34049,
            "unit": "B/op",
            "extra": "18316 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 828,
            "unit": "allocs/op",
            "extra": "18316 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test)",
            "value": 185936,
            "unit": "ns/op\t   93773 B/op\t    2237 allocs/op",
            "extra": "6513 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 185936,
            "unit": "ns/op",
            "extra": "6513 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 93773,
            "unit": "B/op",
            "extra": "6513 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 2237,
            "unit": "allocs/op",
            "extra": "6513 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test)",
            "value": 7747,
            "unit": "ns/op\t    7728 B/op\t     117 allocs/op",
            "extra": "155769 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 7747,
            "unit": "ns/op",
            "extra": "155769 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 7728,
            "unit": "B/op",
            "extra": "155769 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 117,
            "unit": "allocs/op",
            "extra": "155769 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test)",
            "value": 11563,
            "unit": "ns/op\t    9544 B/op\t     179 allocs/op",
            "extra": "105495 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 11563,
            "unit": "ns/op",
            "extra": "105495 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 9544,
            "unit": "B/op",
            "extra": "105495 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 179,
            "unit": "allocs/op",
            "extra": "105495 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test)",
            "value": 12258,
            "unit": "ns/op\t   10056 B/op\t     165 allocs/op",
            "extra": "96042 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 12258,
            "unit": "ns/op",
            "extra": "96042 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 10056,
            "unit": "B/op",
            "extra": "96042 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 165,
            "unit": "allocs/op",
            "extra": "96042 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test)",
            "value": 5677,
            "unit": "ns/op\t    6339 B/op\t      72 allocs/op",
            "extra": "215944 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 5677,
            "unit": "ns/op",
            "extra": "215944 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 6339,
            "unit": "B/op",
            "extra": "215944 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 72,
            "unit": "allocs/op",
            "extra": "215944 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "rm_hull@yahoo.co.uk",
            "name": "Richard Hull",
            "username": "rm-hull"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6c5caddf4a6a1ae896f4289a9c57190014ee775a",
          "message": "perf(parser): optimize runeReader.Read() hot path (#28)\n\n* perf: Optimize runeReader hot path to avoid float math\n\nCache `chunkSize` and `bufferEnd` in `runeReader` to eliminate float64\nmultiplications and interface dispatch overhead during character reads.\n\n* perf(parser): optimize runeReader.Read() hot path\n\nOptimize buffer management in parser/reader.go to reduce per-Read() overhead:\n\n- Pre-compute chunkSize as struct field (avoids float64 on every Read())\n- Cache bufferEnd to avoid interface dispatch on hot path\n- Inline advanceLocation to eliminate function call overhead\n- Use type switches for buffer.Read/Write to enable compiler devirtualization\n\nBenchmark results:\n- BenchmarkReaderRead: ~112,000 -> ~82,777 ns/op (~26% faster)\n- BenchmarkReaderReadWithLimit: ~167,000 -> ~129,062 ns/op (~23% faster)\n\nAll existing functionality preserved: rollback, slice, checkpoint, remaining.\nCompatible with both RingBuffer and UnboundedBuffer.",
          "timestamp": "2026-07-28T00:08:15+01:00",
          "tree_id": "14bd31adece14604386a45b743f0a438aba0b991",
          "url": "https://github.com/rm-hull/jasengo/commit/6c5caddf4a6a1ae896f4289a9c57190014ee775a"
        },
        "date": 1785193827560,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser)",
            "value": 97491,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "11854 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 97491,
            "unit": "ns/op",
            "extra": "11854 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "11854 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "11854 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser)",
            "value": 141069,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "8575 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 141069,
            "unit": "ns/op",
            "extra": "8575 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "8575 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "8575 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser)",
            "value": 144.5,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "7961810 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 144.5,
            "unit": "ns/op",
            "extra": "7961810 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "7961810 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7961810 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser)",
            "value": 583.2,
            "unit": "ns/op\t     528 B/op\t       2 allocs/op",
            "extra": "2052290 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 583.2,
            "unit": "ns/op",
            "extra": "2052290 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 528,
            "unit": "B/op",
            "extra": "2052290 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "2052290 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser)",
            "value": 65683,
            "unit": "ns/op\t   61440 B/op\t       2 allocs/op",
            "extra": "18274 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 65683,
            "unit": "ns/op",
            "extra": "18274 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 61440,
            "unit": "B/op",
            "extra": "18274 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "18274 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser)",
            "value": 9529,
            "unit": "ns/op\t   17264 B/op\t      17 allocs/op",
            "extra": "123922 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9529,
            "unit": "ns/op",
            "extra": "123922 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17264,
            "unit": "B/op",
            "extra": "123922 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "123922 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser)",
            "value": 9946,
            "unit": "ns/op\t   17264 B/op\t      17 allocs/op",
            "extra": "120447 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9946,
            "unit": "ns/op",
            "extra": "120447 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17264,
            "unit": "B/op",
            "extra": "120447 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "120447 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser)",
            "value": 8805,
            "unit": "ns/op\t   17264 B/op\t      17 allocs/op",
            "extra": "135553 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8805,
            "unit": "ns/op",
            "extra": "135553 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17264,
            "unit": "B/op",
            "extra": "135553 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "135553 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser)",
            "value": 9816,
            "unit": "ns/op\t   17264 B/op\t      17 allocs/op",
            "extra": "117603 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9816,
            "unit": "ns/op",
            "extra": "117603 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17264,
            "unit": "B/op",
            "extra": "117603 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "117603 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser)",
            "value": 9816,
            "unit": "ns/op\t   17264 B/op\t      17 allocs/op",
            "extra": "120424 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9816,
            "unit": "ns/op",
            "extra": "120424 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17264,
            "unit": "B/op",
            "extra": "120424 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "120424 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser)",
            "value": 15650,
            "unit": "ns/op\t   25600 B/op\t      23 allocs/op",
            "extra": "76564 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 15650,
            "unit": "ns/op",
            "extra": "76564 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 25600,
            "unit": "B/op",
            "extra": "76564 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 23,
            "unit": "allocs/op",
            "extra": "76564 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser)",
            "value": 10073,
            "unit": "ns/op\t   17352 B/op\t      20 allocs/op",
            "extra": "119848 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10073,
            "unit": "ns/op",
            "extra": "119848 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17352,
            "unit": "B/op",
            "extra": "119848 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "119848 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser)",
            "value": 33464,
            "unit": "ns/op\t   30296 B/op\t      31 allocs/op",
            "extra": "35691 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 33464,
            "unit": "ns/op",
            "extra": "35691 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 30296,
            "unit": "B/op",
            "extra": "35691 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 31,
            "unit": "allocs/op",
            "extra": "35691 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser)",
            "value": 10296,
            "unit": "ns/op\t   17504 B/op\t      23 allocs/op",
            "extra": "114806 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10296,
            "unit": "ns/op",
            "extra": "114806 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17504,
            "unit": "B/op",
            "extra": "114806 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 23,
            "unit": "allocs/op",
            "extra": "114806 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser)",
            "value": 9876,
            "unit": "ns/op\t   17264 B/op\t      17 allocs/op",
            "extra": "121214 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9876,
            "unit": "ns/op",
            "extra": "121214 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17264,
            "unit": "B/op",
            "extra": "121214 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "121214 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser)",
            "value": 10009,
            "unit": "ns/op\t   17328 B/op\t      21 allocs/op",
            "extra": "121231 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10009,
            "unit": "ns/op",
            "extra": "121231 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17328,
            "unit": "B/op",
            "extra": "121231 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "121231 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser)",
            "value": 10209,
            "unit": "ns/op\t   17344 B/op\t      18 allocs/op",
            "extra": "117616 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10209,
            "unit": "ns/op",
            "extra": "117616 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17344,
            "unit": "B/op",
            "extra": "117616 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "117616 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser)",
            "value": 16720,
            "unit": "ns/op\t   23613 B/op\t      20 allocs/op",
            "extra": "71656 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 16720,
            "unit": "ns/op",
            "extra": "71656 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 23613,
            "unit": "B/op",
            "extra": "71656 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "71656 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser)",
            "value": 18055,
            "unit": "ns/op\t   24267 B/op\t      20 allocs/op",
            "extra": "65445 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 18055,
            "unit": "ns/op",
            "extra": "65445 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 24267,
            "unit": "B/op",
            "extra": "65445 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "65445 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser)",
            "value": 10227,
            "unit": "ns/op\t   17424 B/op\t      22 allocs/op",
            "extra": "117534 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10227,
            "unit": "ns/op",
            "extra": "117534 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17424,
            "unit": "B/op",
            "extra": "117534 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 22,
            "unit": "allocs/op",
            "extra": "117534 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser)",
            "value": 10061,
            "unit": "ns/op\t   17408 B/op\t      21 allocs/op",
            "extra": "118686 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10061,
            "unit": "ns/op",
            "extra": "118686 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17408,
            "unit": "B/op",
            "extra": "118686 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "118686 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser)",
            "value": 10111,
            "unit": "ns/op\t   17272 B/op\t      18 allocs/op",
            "extra": "120828 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10111,
            "unit": "ns/op",
            "extra": "120828 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17272,
            "unit": "B/op",
            "extra": "120828 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "120828 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser)",
            "value": 16282,
            "unit": "ns/op\t   25664 B/op\t      25 allocs/op",
            "extra": "72170 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 16282,
            "unit": "ns/op",
            "extra": "72170 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 25664,
            "unit": "B/op",
            "extra": "72170 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "72170 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser)",
            "value": 39948,
            "unit": "ns/op\t   44740 B/op\t      73 allocs/op",
            "extra": "29961 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 39948,
            "unit": "ns/op",
            "extra": "29961 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 44740,
            "unit": "B/op",
            "extra": "29961 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 73,
            "unit": "allocs/op",
            "extra": "29961 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser)",
            "value": 10029,
            "unit": "ns/op\t   17408 B/op\t      20 allocs/op",
            "extra": "116949 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10029,
            "unit": "ns/op",
            "extra": "116949 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17408,
            "unit": "B/op",
            "extra": "116949 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "116949 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser)",
            "value": 9968,
            "unit": "ns/op\t   17344 B/op\t      19 allocs/op",
            "extra": "120662 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9968,
            "unit": "ns/op",
            "extra": "120662 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17344,
            "unit": "B/op",
            "extra": "120662 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 19,
            "unit": "allocs/op",
            "extra": "120662 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser)",
            "value": 10062,
            "unit": "ns/op\t   17328 B/op\t      18 allocs/op",
            "extra": "119383 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10062,
            "unit": "ns/op",
            "extra": "119383 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17328,
            "unit": "B/op",
            "extra": "119383 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "119383 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser)",
            "value": 2589,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "452208 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 2589,
            "unit": "ns/op",
            "extra": "452208 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "452208 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "452208 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser)",
            "value": 32.63,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "35997722 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 32.63,
            "unit": "ns/op",
            "extra": "35997722 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "35997722 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "35997722 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser)",
            "value": 2.314,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "510509366 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 2.314,
            "unit": "ns/op",
            "extra": "510509366 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "510509366 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "510509366 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser)",
            "value": 1.799,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "671798361 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1.799,
            "unit": "ns/op",
            "extra": "671798361 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "671798361 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "671798361 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser)",
            "value": 1.785,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "665688111 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1.785,
            "unit": "ns/op",
            "extra": "665688111 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "665688111 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "665688111 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 5.857,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "204810438 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 5.857,
            "unit": "ns/op",
            "extra": "204810438 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "204810438 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "204810438 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 2.97,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "408162328 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 2.97,
            "unit": "ns/op",
            "extra": "408162328 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "408162328 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "408162328 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 96.63,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "12278802 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 96.63,
            "unit": "ns/op",
            "extra": "12278802 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "12278802 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "12278802 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 99.21,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "12084169 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 99.21,
            "unit": "ns/op",
            "extra": "12084169 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "12084169 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "12084169 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 6.387,
            "unit": "ns/op\t      23 B/op\t       0 allocs/op",
            "extra": "192188830 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 6.387,
            "unit": "ns/op",
            "extra": "192188830 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 23,
            "unit": "B/op",
            "extra": "192188830 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "192188830 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 2.025,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "592118532 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 2.025,
            "unit": "ns/op",
            "extra": "592118532 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "592118532 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "592118532 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 109.3,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "10266970 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 109.3,
            "unit": "ns/op",
            "extra": "10266970 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "10266970 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "10266970 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 31602,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "37976 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 31602,
            "unit": "ns/op",
            "extra": "37976 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "37976 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "37976 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test)",
            "value": 59641,
            "unit": "ns/op\t   34099 B/op\t     828 allocs/op",
            "extra": "20113 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 59641,
            "unit": "ns/op",
            "extra": "20113 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 34099,
            "unit": "B/op",
            "extra": "20113 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 828,
            "unit": "allocs/op",
            "extra": "20113 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test)",
            "value": 173452,
            "unit": "ns/op\t   93910 B/op\t    2237 allocs/op",
            "extra": "7044 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 173452,
            "unit": "ns/op",
            "extra": "7044 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 93910,
            "unit": "B/op",
            "extra": "7044 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 2237,
            "unit": "allocs/op",
            "extra": "7044 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test)",
            "value": 7230,
            "unit": "ns/op\t    7744 B/op\t     117 allocs/op",
            "extra": "165681 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 7230,
            "unit": "ns/op",
            "extra": "165681 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 7744,
            "unit": "B/op",
            "extra": "165681 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 117,
            "unit": "allocs/op",
            "extra": "165681 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test)",
            "value": 10738,
            "unit": "ns/op\t    9560 B/op\t     179 allocs/op",
            "extra": "113378 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 10738,
            "unit": "ns/op",
            "extra": "113378 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 9560,
            "unit": "B/op",
            "extra": "113378 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 179,
            "unit": "allocs/op",
            "extra": "113378 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test)",
            "value": 11993,
            "unit": "ns/op\t   10072 B/op\t     165 allocs/op",
            "extra": "98210 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 11993,
            "unit": "ns/op",
            "extra": "98210 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 10072,
            "unit": "B/op",
            "extra": "98210 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 165,
            "unit": "allocs/op",
            "extra": "98210 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test)",
            "value": 5500,
            "unit": "ns/op\t    6355 B/op\t      72 allocs/op",
            "extra": "219526 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 5500,
            "unit": "ns/op",
            "extra": "219526 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 6355,
            "unit": "B/op",
            "extra": "219526 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 72,
            "unit": "allocs/op",
            "extra": "219526 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "rm_hull@yahoo.co.uk",
            "name": "Richard Hull",
            "username": "rm-hull"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0f4166279e9b746735dca7f97d19a97a8e0af08b",
          "message": "perf(parser): implement lock-free ParseError pooling (#29)\n\n* perf(parser): optimize reader allocations and string slicing\n\n- Pre-allocate `UnboundedBuffer` capacity to 512 runes to reduce growth\nreallocations.\n- Reduce `bufio.NewReader` size from 4096 to 512 bytes per reader.\n- Optimize `runeReader.Slice` to avoid intermediate slice allocations\nvia type switching.\n- Hoist `Many` parser closure in `Many1` combinator.\n\n* perf(parser): implement lock-free ParseError pooling",
          "timestamp": "2026-07-28T01:18:33+01:00",
          "tree_id": "db3497ed8c9bcc34131bca06c4b32ff1079c64ed",
          "url": "https://github.com/rm-hull/jasengo/commit/0f4166279e9b746735dca7f97d19a97a8e0af08b"
        },
        "date": 1785198042500,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser)",
            "value": 109297,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "10695 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 109297,
            "unit": "ns/op",
            "extra": "10695 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "10695 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10695 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser)",
            "value": 148485,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "8152 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 148485,
            "unit": "ns/op",
            "extra": "8152 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "8152 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "8152 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser)",
            "value": 157.8,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "7562100 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 157.8,
            "unit": "ns/op",
            "extra": "7562100 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "7562100 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7562100 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser)",
            "value": 548.7,
            "unit": "ns/op\t     112 B/op\t       1 allocs/op",
            "extra": "2192157 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 548.7,
            "unit": "ns/op",
            "extra": "2192157 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 112,
            "unit": "B/op",
            "extra": "2192157 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2192157 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser)",
            "value": 69812,
            "unit": "ns/op\t   12288 B/op\t       1 allocs/op",
            "extra": "17161 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 69812,
            "unit": "ns/op",
            "extra": "17161 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 12288,
            "unit": "B/op",
            "extra": "17161 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "17161 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser)",
            "value": 8708,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "137026 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8708,
            "unit": "ns/op",
            "extra": "137026 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "137026 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "137026 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser)",
            "value": 9221,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "127573 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9221,
            "unit": "ns/op",
            "extra": "127573 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "127573 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "127573 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser)",
            "value": 7834,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "154614 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7834,
            "unit": "ns/op",
            "extra": "154614 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "154614 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "154614 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser)",
            "value": 9056,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "132895 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9056,
            "unit": "ns/op",
            "extra": "132895 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "132895 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "132895 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser)",
            "value": 9084,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "132994 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9084,
            "unit": "ns/op",
            "extra": "132994 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "132994 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "132994 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser)",
            "value": 14953,
            "unit": "ns/op\t   19912 B/op\t      14 allocs/op",
            "extra": "80836 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 14953,
            "unit": "ns/op",
            "extra": "80836 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 19912,
            "unit": "B/op",
            "extra": "80836 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 14,
            "unit": "allocs/op",
            "extra": "80836 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser)",
            "value": 9460,
            "unit": "ns/op\t   11664 B/op\t      11 allocs/op",
            "extra": "128323 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9460,
            "unit": "ns/op",
            "extra": "128323 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11664,
            "unit": "B/op",
            "extra": "128323 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "128323 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser)",
            "value": 36652,
            "unit": "ns/op\t   24584 B/op\t      21 allocs/op",
            "extra": "32570 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 36652,
            "unit": "ns/op",
            "extra": "32570 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 24584,
            "unit": "B/op",
            "extra": "32570 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "32570 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser)",
            "value": 9496,
            "unit": "ns/op\t   11768 B/op\t      13 allocs/op",
            "extra": "125935 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9496,
            "unit": "ns/op",
            "extra": "125935 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11768,
            "unit": "B/op",
            "extra": "125935 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "125935 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser)",
            "value": 9087,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "129585 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9087,
            "unit": "ns/op",
            "extra": "129585 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "129585 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "129585 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser)",
            "value": 9318,
            "unit": "ns/op\t   11704 B/op\t      13 allocs/op",
            "extra": "126008 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9318,
            "unit": "ns/op",
            "extra": "126008 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11704,
            "unit": "B/op",
            "extra": "126008 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "126008 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser)",
            "value": 9319,
            "unit": "ns/op\t   11720 B/op\t      10 allocs/op",
            "extra": "127776 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9319,
            "unit": "ns/op",
            "extra": "127776 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11720,
            "unit": "B/op",
            "extra": "127776 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "127776 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser)",
            "value": 16021,
            "unit": "ns/op\t   13033 B/op\t      11 allocs/op",
            "extra": "73142 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 16021,
            "unit": "ns/op",
            "extra": "73142 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 13033,
            "unit": "B/op",
            "extra": "73142 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "73142 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser)",
            "value": 17229,
            "unit": "ns/op\t   13160 B/op\t      11 allocs/op",
            "extra": "69070 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 17229,
            "unit": "ns/op",
            "extra": "69070 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 13160,
            "unit": "B/op",
            "extra": "69070 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "69070 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser)",
            "value": 9584,
            "unit": "ns/op\t   11736 B/op\t      13 allocs/op",
            "extra": "125390 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9584,
            "unit": "ns/op",
            "extra": "125390 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11736,
            "unit": "B/op",
            "extra": "125390 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "125390 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser)",
            "value": 9386,
            "unit": "ns/op\t   11720 B/op\t      12 allocs/op",
            "extra": "128193 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9386,
            "unit": "ns/op",
            "extra": "128193 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11720,
            "unit": "B/op",
            "extra": "128193 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "128193 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser)",
            "value": 9084,
            "unit": "ns/op\t   11644 B/op\t      10 allocs/op",
            "extra": "133098 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9084,
            "unit": "ns/op",
            "extra": "133098 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11644,
            "unit": "B/op",
            "extra": "133098 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "133098 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser)",
            "value": 15872,
            "unit": "ns/op\t   19976 B/op\t      16 allocs/op",
            "extra": "76044 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 15872,
            "unit": "ns/op",
            "extra": "76044 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 19976,
            "unit": "B/op",
            "extra": "76044 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 16,
            "unit": "allocs/op",
            "extra": "76044 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser)",
            "value": 39733,
            "unit": "ns/op\t   17787 B/op\t      50 allocs/op",
            "extra": "30135 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 39733,
            "unit": "ns/op",
            "extra": "30135 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17787,
            "unit": "B/op",
            "extra": "30135 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 50,
            "unit": "allocs/op",
            "extra": "30135 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser)",
            "value": 9310,
            "unit": "ns/op\t   11736 B/op\t      11 allocs/op",
            "extra": "130263 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9310,
            "unit": "ns/op",
            "extra": "130263 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11736,
            "unit": "B/op",
            "extra": "130263 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "130263 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser)",
            "value": 9304,
            "unit": "ns/op\t   11656 B/op\t      10 allocs/op",
            "extra": "132216 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9304,
            "unit": "ns/op",
            "extra": "132216 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11656,
            "unit": "B/op",
            "extra": "132216 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "132216 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser)",
            "value": 9256,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "121470 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9256,
            "unit": "ns/op",
            "extra": "121470 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "121470 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "121470 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser)",
            "value": 3116,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "429312 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 3116,
            "unit": "ns/op",
            "extra": "429312 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "429312 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "429312 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser)",
            "value": 40.28,
            "unit": "ns/op\t      80 B/op\t       1 allocs/op",
            "extra": "28444479 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 40.28,
            "unit": "ns/op",
            "extra": "28444479 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 80,
            "unit": "B/op",
            "extra": "28444479 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "28444479 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser)",
            "value": 2.54,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "480859322 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 2.54,
            "unit": "ns/op",
            "extra": "480859322 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "480859322 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "480859322 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser)",
            "value": 1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser)",
            "value": 1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 4.55,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "263143674 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 4.55,
            "unit": "ns/op",
            "extra": "263143674 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "263143674 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "263143674 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 3.126,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "381499868 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 3.126,
            "unit": "ns/op",
            "extra": "381499868 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "381499868 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "381499868 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 93.84,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "12488706 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 93.84,
            "unit": "ns/op",
            "extra": "12488706 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "12488706 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "12488706 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 100.4,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "12529399 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 100.4,
            "unit": "ns/op",
            "extra": "12529399 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "12529399 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "12529399 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 4.678,
            "unit": "ns/op\t      23 B/op\t       0 allocs/op",
            "extra": "246211914 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 4.678,
            "unit": "ns/op",
            "extra": "246211914 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 23,
            "unit": "B/op",
            "extra": "246211914 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "246211914 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 2.19,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "548455512 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 2.19,
            "unit": "ns/op",
            "extra": "548455512 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "548455512 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "548455512 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 108.4,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "10693774 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 108.4,
            "unit": "ns/op",
            "extra": "10693774 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "10693774 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "10693774 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 28255,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "42477 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 28255,
            "unit": "ns/op",
            "extra": "42477 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "42477 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "42477 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test)",
            "value": 59793,
            "unit": "ns/op\t   18400 B/op\t     619 allocs/op",
            "extra": "19732 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 59793,
            "unit": "ns/op",
            "extra": "19732 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 18400,
            "unit": "B/op",
            "extra": "19732 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 619,
            "unit": "allocs/op",
            "extra": "19732 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test)",
            "value": 166126,
            "unit": "ns/op\t   45894 B/op\t    1674 allocs/op",
            "extra": "7184 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 166126,
            "unit": "ns/op",
            "extra": "7184 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 45894,
            "unit": "B/op",
            "extra": "7184 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 1674,
            "unit": "allocs/op",
            "extra": "7184 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test)",
            "value": 6754,
            "unit": "ns/op\t    4408 B/op\t      85 allocs/op",
            "extra": "173840 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 6754,
            "unit": "ns/op",
            "extra": "173840 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 4408,
            "unit": "B/op",
            "extra": "173840 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "173840 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test)",
            "value": 10456,
            "unit": "ns/op\t    5336 B/op\t     131 allocs/op",
            "extra": "117512 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 10456,
            "unit": "ns/op",
            "extra": "117512 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 5336,
            "unit": "B/op",
            "extra": "117512 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "117512 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test)",
            "value": 10745,
            "unit": "ns/op\t    5712 B/op\t     122 allocs/op",
            "extra": "104840 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 10745,
            "unit": "ns/op",
            "extra": "104840 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 5712,
            "unit": "B/op",
            "extra": "104840 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "104840 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test)",
            "value": 4940,
            "unit": "ns/op\t    3939 B/op\t      54 allocs/op",
            "extra": "243876 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 4940,
            "unit": "ns/op",
            "extra": "243876 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 3939,
            "unit": "B/op",
            "extra": "243876 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "243876 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "rm_hull@yahoo.co.uk",
            "name": "Richard Hull",
            "username": "rm-hull"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dbdc8a3acf5d1f535403ee6281373f1f685ff879",
          "message": "perf(buffer): optimize slice operations via SliceString helpers (#30)",
          "timestamp": "2026-07-28T09:18:56+01:00",
          "tree_id": "c438d9e0c41c21f7ddd3fa609796691f4ccb3460",
          "url": "https://github.com/rm-hull/jasengo/commit/dbdc8a3acf5d1f535403ee6281373f1f685ff879"
        },
        "date": 1785226874259,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser)",
            "value": 106651,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "10623 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 106651,
            "unit": "ns/op",
            "extra": "10623 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "10623 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10623 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser)",
            "value": 139599,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "8433 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 139599,
            "unit": "ns/op",
            "extra": "8433 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "8433 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "8433 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser)",
            "value": 146.4,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "8180648 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 146.4,
            "unit": "ns/op",
            "extra": "8180648 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "8180648 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "8180648 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser)",
            "value": 542,
            "unit": "ns/op\t     112 B/op\t       1 allocs/op",
            "extra": "2219212 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 542,
            "unit": "ns/op",
            "extra": "2219212 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 112,
            "unit": "B/op",
            "extra": "2219212 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2219212 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser)",
            "value": 68124,
            "unit": "ns/op\t   12288 B/op\t       1 allocs/op",
            "extra": "17504 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 68124,
            "unit": "ns/op",
            "extra": "17504 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 12288,
            "unit": "B/op",
            "extra": "17504 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "17504 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser)",
            "value": 8660,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "135949 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8660,
            "unit": "ns/op",
            "extra": "135949 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "135949 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "135949 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser)",
            "value": 9748,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "128026 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9748,
            "unit": "ns/op",
            "extra": "128026 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "128026 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "128026 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser)",
            "value": 7977,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "147110 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7977,
            "unit": "ns/op",
            "extra": "147110 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "147110 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "147110 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser)",
            "value": 9172,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "131450 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9172,
            "unit": "ns/op",
            "extra": "131450 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "131450 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "131450 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser)",
            "value": 9150,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "130347 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9150,
            "unit": "ns/op",
            "extra": "130347 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "130347 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "130347 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser)",
            "value": 15141,
            "unit": "ns/op\t   19912 B/op\t      14 allocs/op",
            "extra": "78116 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 15141,
            "unit": "ns/op",
            "extra": "78116 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 19912,
            "unit": "B/op",
            "extra": "78116 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 14,
            "unit": "allocs/op",
            "extra": "78116 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser)",
            "value": 9712,
            "unit": "ns/op\t   11664 B/op\t      11 allocs/op",
            "extra": "127282 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9712,
            "unit": "ns/op",
            "extra": "127282 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11664,
            "unit": "B/op",
            "extra": "127282 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "127282 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser)",
            "value": 38221,
            "unit": "ns/op\t   24584 B/op\t      21 allocs/op",
            "extra": "31204 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 38221,
            "unit": "ns/op",
            "extra": "31204 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 24584,
            "unit": "B/op",
            "extra": "31204 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "31204 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser)",
            "value": 9241,
            "unit": "ns/op\t   11768 B/op\t      13 allocs/op",
            "extra": "126022 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9241,
            "unit": "ns/op",
            "extra": "126022 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11768,
            "unit": "B/op",
            "extra": "126022 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "126022 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser)",
            "value": 8986,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "133032 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8986,
            "unit": "ns/op",
            "extra": "133032 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "133032 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "133032 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser)",
            "value": 9154,
            "unit": "ns/op\t   11704 B/op\t      13 allocs/op",
            "extra": "125163 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9154,
            "unit": "ns/op",
            "extra": "125163 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11704,
            "unit": "B/op",
            "extra": "125163 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "125163 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser)",
            "value": 9414,
            "unit": "ns/op\t   11720 B/op\t      10 allocs/op",
            "extra": "129448 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9414,
            "unit": "ns/op",
            "extra": "129448 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11720,
            "unit": "B/op",
            "extra": "129448 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "129448 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser)",
            "value": 15817,
            "unit": "ns/op\t   13026 B/op\t      11 allocs/op",
            "extra": "76371 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 15817,
            "unit": "ns/op",
            "extra": "76371 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 13026,
            "unit": "B/op",
            "extra": "76371 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "76371 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser)",
            "value": 17106,
            "unit": "ns/op\t   13160 B/op\t      11 allocs/op",
            "extra": "68947 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 17106,
            "unit": "ns/op",
            "extra": "68947 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 13160,
            "unit": "B/op",
            "extra": "68947 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "68947 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser)",
            "value": 9792,
            "unit": "ns/op\t   11736 B/op\t      13 allocs/op",
            "extra": "120361 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9792,
            "unit": "ns/op",
            "extra": "120361 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11736,
            "unit": "B/op",
            "extra": "120361 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "120361 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser)",
            "value": 9412,
            "unit": "ns/op\t   11720 B/op\t      12 allocs/op",
            "extra": "128304 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9412,
            "unit": "ns/op",
            "extra": "128304 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11720,
            "unit": "B/op",
            "extra": "128304 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "128304 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser)",
            "value": 9130,
            "unit": "ns/op\t   11644 B/op\t      10 allocs/op",
            "extra": "131451 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9130,
            "unit": "ns/op",
            "extra": "131451 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11644,
            "unit": "B/op",
            "extra": "131451 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "131451 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser)",
            "value": 15608,
            "unit": "ns/op\t   19976 B/op\t      16 allocs/op",
            "extra": "75849 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 15608,
            "unit": "ns/op",
            "extra": "75849 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 19976,
            "unit": "B/op",
            "extra": "75849 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 16,
            "unit": "allocs/op",
            "extra": "75849 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser)",
            "value": 37892,
            "unit": "ns/op\t   17806 B/op\t      50 allocs/op",
            "extra": "31072 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 37892,
            "unit": "ns/op",
            "extra": "31072 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17806,
            "unit": "B/op",
            "extra": "31072 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 50,
            "unit": "allocs/op",
            "extra": "31072 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser)",
            "value": 9394,
            "unit": "ns/op\t   11736 B/op\t      11 allocs/op",
            "extra": "118218 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9394,
            "unit": "ns/op",
            "extra": "118218 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11736,
            "unit": "B/op",
            "extra": "118218 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "118218 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser)",
            "value": 9159,
            "unit": "ns/op\t   11656 B/op\t      10 allocs/op",
            "extra": "130902 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9159,
            "unit": "ns/op",
            "extra": "130902 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11656,
            "unit": "B/op",
            "extra": "130902 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "130902 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser)",
            "value": 9156,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "125932 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9156,
            "unit": "ns/op",
            "extra": "125932 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "125932 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "125932 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser)",
            "value": 2461,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "477756 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 2461,
            "unit": "ns/op",
            "extra": "477756 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "477756 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "477756 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser)",
            "value": 37.18,
            "unit": "ns/op\t      80 B/op\t       1 allocs/op",
            "extra": "31231272 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 37.18,
            "unit": "ns/op",
            "extra": "31231272 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 80,
            "unit": "B/op",
            "extra": "31231272 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "31231272 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser)",
            "value": 2.116,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "565972146 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 2.116,
            "unit": "ns/op",
            "extra": "565972146 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "565972146 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "565972146 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser)",
            "value": 1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser)",
            "value": 1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 4.954,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "242589885 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 4.954,
            "unit": "ns/op",
            "extra": "242589885 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "242589885 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "242589885 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 3.17,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "377997914 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 3.17,
            "unit": "ns/op",
            "extra": "377997914 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "377997914 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "377997914 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 96.12,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "12063742 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 96.12,
            "unit": "ns/op",
            "extra": "12063742 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "12063742 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "12063742 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 98.55,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "12276393 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 98.55,
            "unit": "ns/op",
            "extra": "12276393 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "12276393 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "12276393 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 4.571,
            "unit": "ns/op\t      21 B/op\t       0 allocs/op",
            "extra": "270851169 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 4.571,
            "unit": "ns/op",
            "extra": "270851169 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 21,
            "unit": "B/op",
            "extra": "270851169 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "270851169 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 2.134,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "558106844 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 2.134,
            "unit": "ns/op",
            "extra": "558106844 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "558106844 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "558106844 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 100.1,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "10762574 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 100.1,
            "unit": "ns/op",
            "extra": "10762574 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "10762574 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "10762574 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 34396,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "34670 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 34396,
            "unit": "ns/op",
            "extra": "34670 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "34670 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "34670 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test)",
            "value": 56616,
            "unit": "ns/op\t   18395 B/op\t     619 allocs/op",
            "extra": "21135 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 56616,
            "unit": "ns/op",
            "extra": "21135 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 18395,
            "unit": "B/op",
            "extra": "21135 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 619,
            "unit": "allocs/op",
            "extra": "21135 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test)",
            "value": 160726,
            "unit": "ns/op\t   45818 B/op\t    1674 allocs/op",
            "extra": "6957 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 160726,
            "unit": "ns/op",
            "extra": "6957 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 45818,
            "unit": "B/op",
            "extra": "6957 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 1674,
            "unit": "allocs/op",
            "extra": "6957 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test)",
            "value": 6560,
            "unit": "ns/op\t    4408 B/op\t      85 allocs/op",
            "extra": "185250 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 6560,
            "unit": "ns/op",
            "extra": "185250 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 4408,
            "unit": "B/op",
            "extra": "185250 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "185250 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test)",
            "value": 9972,
            "unit": "ns/op\t    5336 B/op\t     131 allocs/op",
            "extra": "121833 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 9972,
            "unit": "ns/op",
            "extra": "121833 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 5336,
            "unit": "B/op",
            "extra": "121833 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "121833 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test)",
            "value": 10715,
            "unit": "ns/op\t    5712 B/op\t     122 allocs/op",
            "extra": "113083 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 10715,
            "unit": "ns/op",
            "extra": "113083 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 5712,
            "unit": "B/op",
            "extra": "113083 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "113083 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test)",
            "value": 4793,
            "unit": "ns/op\t    3940 B/op\t      54 allocs/op",
            "extra": "249556 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 4793,
            "unit": "ns/op",
            "extra": "249556 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 3940,
            "unit": "B/op",
            "extra": "249556 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "249556 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "284df2faa9089c02943e808f2eb9c40fd2cf3c1a",
          "message": "chore(deps): Bump github.com/stretchr/testify from 1.11.1 to 1.12.0 (#31)\n\nBumps [github.com/stretchr/testify](https://github.com/stretchr/testify) from 1.11.1 to 1.12.0.\n- [Release notes](https://github.com/stretchr/testify/releases)\n- [Commits](https://github.com/stretchr/testify/compare/v1.11.1...v1.12.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/stretchr/testify\n  dependency-version: 1.12.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-17T20:21:07+01:00",
          "tree_id": "ba8883f578ea3e242ccb2d8c5df673eb45529065",
          "url": "https://github.com/rm-hull/jasengo/commit/284df2faa9089c02943e808f2eb9c40fd2cf3c1a"
        },
        "date": 1786994642138,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser)",
            "value": 82670,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "13554 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 82670,
            "unit": "ns/op",
            "extra": "13554 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "13554 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13554 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser)",
            "value": 107156,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 107156,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser)",
            "value": 114.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "10569520 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 114.6,
            "unit": "ns/op",
            "extra": "10569520 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "10569520 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10569520 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser)",
            "value": 425.3,
            "unit": "ns/op\t     112 B/op\t       1 allocs/op",
            "extra": "2848173 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 425.3,
            "unit": "ns/op",
            "extra": "2848173 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 112,
            "unit": "B/op",
            "extra": "2848173 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2848173 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser)",
            "value": 53276,
            "unit": "ns/op\t   12288 B/op\t       1 allocs/op",
            "extra": "22702 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 53276,
            "unit": "ns/op",
            "extra": "22702 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 12288,
            "unit": "B/op",
            "extra": "22702 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "22702 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser)",
            "value": 6758,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "176238 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 6758,
            "unit": "ns/op",
            "extra": "176238 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "176238 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "176238 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser)",
            "value": 7206,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "168434 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7206,
            "unit": "ns/op",
            "extra": "168434 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "168434 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "168434 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser)",
            "value": 6120,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "190604 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 6120,
            "unit": "ns/op",
            "extra": "190604 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "190604 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "190604 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser)",
            "value": 6992,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "169116 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 6992,
            "unit": "ns/op",
            "extra": "169116 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "169116 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "169116 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser)",
            "value": 6884,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "175029 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 6884,
            "unit": "ns/op",
            "extra": "175029 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "175029 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "175029 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser)",
            "value": 11663,
            "unit": "ns/op\t   19912 B/op\t      14 allocs/op",
            "extra": "102967 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 11663,
            "unit": "ns/op",
            "extra": "102967 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 19912,
            "unit": "B/op",
            "extra": "102967 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 14,
            "unit": "allocs/op",
            "extra": "102967 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser)",
            "value": 7223,
            "unit": "ns/op\t   11664 B/op\t      11 allocs/op",
            "extra": "168789 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7223,
            "unit": "ns/op",
            "extra": "168789 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11664,
            "unit": "B/op",
            "extra": "168789 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "168789 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser)",
            "value": 28707,
            "unit": "ns/op\t   24584 B/op\t      21 allocs/op",
            "extra": "41700 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 28707,
            "unit": "ns/op",
            "extra": "41700 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 24584,
            "unit": "B/op",
            "extra": "41700 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "41700 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser)",
            "value": 7261,
            "unit": "ns/op\t   11768 B/op\t      13 allocs/op",
            "extra": "163606 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7261,
            "unit": "ns/op",
            "extra": "163606 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11768,
            "unit": "B/op",
            "extra": "163606 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "163606 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser)",
            "value": 6972,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "174788 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 6972,
            "unit": "ns/op",
            "extra": "174788 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "174788 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "174788 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser)",
            "value": 7062,
            "unit": "ns/op\t   11704 B/op\t      13 allocs/op",
            "extra": "168181 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7062,
            "unit": "ns/op",
            "extra": "168181 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11704,
            "unit": "B/op",
            "extra": "168181 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "168181 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser)",
            "value": 7283,
            "unit": "ns/op\t   11720 B/op\t      10 allocs/op",
            "extra": "167652 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7283,
            "unit": "ns/op",
            "extra": "167652 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11720,
            "unit": "B/op",
            "extra": "167652 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "167652 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser)",
            "value": 12241,
            "unit": "ns/op\t   13027 B/op\t      11 allocs/op",
            "extra": "98359 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 12241,
            "unit": "ns/op",
            "extra": "98359 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 13027,
            "unit": "B/op",
            "extra": "98359 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "98359 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser)",
            "value": 13489,
            "unit": "ns/op\t   13165 B/op\t      11 allocs/op",
            "extra": "86828 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 13489,
            "unit": "ns/op",
            "extra": "86828 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 13165,
            "unit": "B/op",
            "extra": "86828 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "86828 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser)",
            "value": 7247,
            "unit": "ns/op\t   11736 B/op\t      13 allocs/op",
            "extra": "164899 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7247,
            "unit": "ns/op",
            "extra": "164899 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11736,
            "unit": "B/op",
            "extra": "164899 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "164899 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser)",
            "value": 7188,
            "unit": "ns/op\t   11720 B/op\t      12 allocs/op",
            "extra": "165825 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7188,
            "unit": "ns/op",
            "extra": "165825 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11720,
            "unit": "B/op",
            "extra": "165825 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "165825 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser)",
            "value": 7116,
            "unit": "ns/op\t   11644 B/op\t      10 allocs/op",
            "extra": "170690 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7116,
            "unit": "ns/op",
            "extra": "170690 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11644,
            "unit": "B/op",
            "extra": "170690 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "170690 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser)",
            "value": 12262,
            "unit": "ns/op\t   19976 B/op\t      16 allocs/op",
            "extra": "97508 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 12262,
            "unit": "ns/op",
            "extra": "97508 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 19976,
            "unit": "B/op",
            "extra": "97508 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 16,
            "unit": "allocs/op",
            "extra": "97508 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser)",
            "value": 28954,
            "unit": "ns/op\t   17804 B/op\t      50 allocs/op",
            "extra": "41493 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 28954,
            "unit": "ns/op",
            "extra": "41493 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17804,
            "unit": "B/op",
            "extra": "41493 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 50,
            "unit": "allocs/op",
            "extra": "41493 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser)",
            "value": 7101,
            "unit": "ns/op\t   11736 B/op\t      11 allocs/op",
            "extra": "169299 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7101,
            "unit": "ns/op",
            "extra": "169299 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11736,
            "unit": "B/op",
            "extra": "169299 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "169299 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser)",
            "value": 7096,
            "unit": "ns/op\t   11656 B/op\t      10 allocs/op",
            "extra": "169729 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7096,
            "unit": "ns/op",
            "extra": "169729 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11656,
            "unit": "B/op",
            "extra": "169729 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "169729 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser)",
            "value": 7040,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "166476 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7040,
            "unit": "ns/op",
            "extra": "166476 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "166476 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "166476 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser)",
            "value": 1770,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "588769 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1770,
            "unit": "ns/op",
            "extra": "588769 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "588769 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "588769 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser)",
            "value": 28.78,
            "unit": "ns/op\t      80 B/op\t       1 allocs/op",
            "extra": "39930706 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 28.78,
            "unit": "ns/op",
            "extra": "39930706 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 80,
            "unit": "B/op",
            "extra": "39930706 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "39930706 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser)",
            "value": 1.64,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "730786245 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1.64,
            "unit": "ns/op",
            "extra": "730786245 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "730786245 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "730786245 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser)",
            "value": 1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser)",
            "value": 1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 3.829,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "313307974 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 3.829,
            "unit": "ns/op",
            "extra": "313307974 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "313307974 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "313307974 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 2.461,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "484784544 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 2.461,
            "unit": "ns/op",
            "extra": "484784544 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "484784544 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "484784544 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 72.55,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "15349117 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 72.55,
            "unit": "ns/op",
            "extra": "15349117 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "15349117 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "15349117 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 76.12,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "15276274 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 76.12,
            "unit": "ns/op",
            "extra": "15276274 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "15276274 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "15276274 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 3.058,
            "unit": "ns/op\t      20 B/op\t       0 allocs/op",
            "extra": "343347332 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 3.058,
            "unit": "ns/op",
            "extra": "343347332 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 20,
            "unit": "B/op",
            "extra": "343347332 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "343347332 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 1.641,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "730012716 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 1.641,
            "unit": "ns/op",
            "extra": "730012716 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "730012716 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "730012716 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 75.9,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "14007808 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 75.9,
            "unit": "ns/op",
            "extra": "14007808 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "14007808 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "14007808 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 27708,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "43298 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 27708,
            "unit": "ns/op",
            "extra": "43298 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "43298 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "43298 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test)",
            "value": 43800,
            "unit": "ns/op\t   18391 B/op\t     619 allocs/op",
            "extra": "27126 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 43800,
            "unit": "ns/op",
            "extra": "27126 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 18391,
            "unit": "B/op",
            "extra": "27126 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 619,
            "unit": "allocs/op",
            "extra": "27126 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test)",
            "value": 124090,
            "unit": "ns/op\t   45903 B/op\t    1674 allocs/op",
            "extra": "9097 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 124090,
            "unit": "ns/op",
            "extra": "9097 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 45903,
            "unit": "B/op",
            "extra": "9097 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 1674,
            "unit": "allocs/op",
            "extra": "9097 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test)",
            "value": 5092,
            "unit": "ns/op\t    4408 B/op\t      85 allocs/op",
            "extra": "234128 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 5092,
            "unit": "ns/op",
            "extra": "234128 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 4408,
            "unit": "B/op",
            "extra": "234128 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "234128 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test)",
            "value": 7849,
            "unit": "ns/op\t    5336 B/op\t     131 allocs/op",
            "extra": "155611 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 7849,
            "unit": "ns/op",
            "extra": "155611 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 5336,
            "unit": "B/op",
            "extra": "155611 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "155611 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test)",
            "value": 8229,
            "unit": "ns/op\t    5712 B/op\t     122 allocs/op",
            "extra": "144271 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 8229,
            "unit": "ns/op",
            "extra": "144271 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 5712,
            "unit": "B/op",
            "extra": "144271 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "144271 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test)",
            "value": 3712,
            "unit": "ns/op\t    3942 B/op\t      54 allocs/op",
            "extra": "324450 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 3712,
            "unit": "ns/op",
            "extra": "324450 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 3942,
            "unit": "B/op",
            "extra": "324450 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "324450 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8e689745e5f6621e4c44c6d439dc8056485b5409",
          "message": "chore(deps): Bump github.com/stretchr/testify from 1.12.0 to 1.12.1 (#32)\n\nBumps [github.com/stretchr/testify](https://github.com/stretchr/testify) from 1.12.0 to 1.12.1.\n- [Release notes](https://github.com/stretchr/testify/releases)\n- [Commits](https://github.com/stretchr/testify/compare/v1.12.0...v1.12.1)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/stretchr/testify\n  dependency-version: 1.12.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-21T07:51:54+01:00",
          "tree_id": "9a0fc1211f0c759c702b37b90a866796b82799c6",
          "url": "https://github.com/rm-hull/jasengo/commit/8e689745e5f6621e4c44c6d439dc8056485b5409"
        },
        "date": 1787295287098,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser)",
            "value": 122893,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "9093 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 122893,
            "unit": "ns/op",
            "extra": "9093 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "9093 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "9093 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser)",
            "value": 138781,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "8239 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 138781,
            "unit": "ns/op",
            "extra": "8239 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "8239 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "8239 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser)",
            "value": 158.7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "7604340 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 158.7,
            "unit": "ns/op",
            "extra": "7604340 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "7604340 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7604340 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser)",
            "value": 583.6,
            "unit": "ns/op\t     112 B/op\t       1 allocs/op",
            "extra": "2050844 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 583.6,
            "unit": "ns/op",
            "extra": "2050844 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 112,
            "unit": "B/op",
            "extra": "2050844 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2050844 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser)",
            "value": 74711,
            "unit": "ns/op\t   12288 B/op\t       1 allocs/op",
            "extra": "16036 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 74711,
            "unit": "ns/op",
            "extra": "16036 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 12288,
            "unit": "B/op",
            "extra": "16036 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "16036 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser)",
            "value": 8697,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "138628 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8697,
            "unit": "ns/op",
            "extra": "138628 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "138628 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "138628 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser)",
            "value": 9308,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "130498 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9308,
            "unit": "ns/op",
            "extra": "130498 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "130498 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "130498 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser)",
            "value": 8013,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "154468 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8013,
            "unit": "ns/op",
            "extra": "154468 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "154468 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "154468 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser)",
            "value": 9226,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "131589 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9226,
            "unit": "ns/op",
            "extra": "131589 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "131589 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "131589 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser)",
            "value": 9190,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "132418 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9190,
            "unit": "ns/op",
            "extra": "132418 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "132418 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "132418 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser)",
            "value": 15138,
            "unit": "ns/op\t   19912 B/op\t      14 allocs/op",
            "extra": "78652 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 15138,
            "unit": "ns/op",
            "extra": "78652 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 19912,
            "unit": "B/op",
            "extra": "78652 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 14,
            "unit": "allocs/op",
            "extra": "78652 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser)",
            "value": 9407,
            "unit": "ns/op\t   11664 B/op\t      11 allocs/op",
            "extra": "129652 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9407,
            "unit": "ns/op",
            "extra": "129652 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11664,
            "unit": "B/op",
            "extra": "129652 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "129652 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser)",
            "value": 38392,
            "unit": "ns/op\t   24584 B/op\t      21 allocs/op",
            "extra": "30805 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 38392,
            "unit": "ns/op",
            "extra": "30805 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 24584,
            "unit": "B/op",
            "extra": "30805 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "30805 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser)",
            "value": 9634,
            "unit": "ns/op\t   11768 B/op\t      13 allocs/op",
            "extra": "123741 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9634,
            "unit": "ns/op",
            "extra": "123741 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11768,
            "unit": "B/op",
            "extra": "123741 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "123741 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser)",
            "value": 9446,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "127528 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9446,
            "unit": "ns/op",
            "extra": "127528 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "127528 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "127528 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser)",
            "value": 9279,
            "unit": "ns/op\t   11704 B/op\t      13 allocs/op",
            "extra": "129597 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9279,
            "unit": "ns/op",
            "extra": "129597 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11704,
            "unit": "B/op",
            "extra": "129597 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "129597 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser)",
            "value": 9317,
            "unit": "ns/op\t   11720 B/op\t      10 allocs/op",
            "extra": "126271 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9317,
            "unit": "ns/op",
            "extra": "126271 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11720,
            "unit": "B/op",
            "extra": "126271 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "126271 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser)",
            "value": 16388,
            "unit": "ns/op\t   13029 B/op\t      11 allocs/op",
            "extra": "73071 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 16388,
            "unit": "ns/op",
            "extra": "73071 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 13029,
            "unit": "B/op",
            "extra": "73071 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "73071 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser)",
            "value": 17724,
            "unit": "ns/op\t   13172 B/op\t      11 allocs/op",
            "extra": "67908 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 17724,
            "unit": "ns/op",
            "extra": "67908 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 13172,
            "unit": "B/op",
            "extra": "67908 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "67908 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser)",
            "value": 9693,
            "unit": "ns/op\t   11736 B/op\t      13 allocs/op",
            "extra": "124485 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9693,
            "unit": "ns/op",
            "extra": "124485 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11736,
            "unit": "B/op",
            "extra": "124485 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "124485 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser)",
            "value": 9529,
            "unit": "ns/op\t   11720 B/op\t      12 allocs/op",
            "extra": "122175 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9529,
            "unit": "ns/op",
            "extra": "122175 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11720,
            "unit": "B/op",
            "extra": "122175 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "122175 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser)",
            "value": 9379,
            "unit": "ns/op\t   11644 B/op\t      10 allocs/op",
            "extra": "127263 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9379,
            "unit": "ns/op",
            "extra": "127263 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11644,
            "unit": "B/op",
            "extra": "127263 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "127263 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser)",
            "value": 16273,
            "unit": "ns/op\t   19976 B/op\t      16 allocs/op",
            "extra": "74161 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 16273,
            "unit": "ns/op",
            "extra": "74161 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 19976,
            "unit": "B/op",
            "extra": "74161 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 16,
            "unit": "allocs/op",
            "extra": "74161 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser)",
            "value": 41657,
            "unit": "ns/op\t   17827 B/op\t      50 allocs/op",
            "extra": "28635 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 41657,
            "unit": "ns/op",
            "extra": "28635 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17827,
            "unit": "B/op",
            "extra": "28635 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 50,
            "unit": "allocs/op",
            "extra": "28635 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser)",
            "value": 9371,
            "unit": "ns/op\t   11736 B/op\t      11 allocs/op",
            "extra": "126698 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9371,
            "unit": "ns/op",
            "extra": "126698 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11736,
            "unit": "B/op",
            "extra": "126698 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "126698 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser)",
            "value": 9291,
            "unit": "ns/op\t   11656 B/op\t      10 allocs/op",
            "extra": "124845 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9291,
            "unit": "ns/op",
            "extra": "124845 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11656,
            "unit": "B/op",
            "extra": "124845 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "124845 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser)",
            "value": 9502,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "132308 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9502,
            "unit": "ns/op",
            "extra": "132308 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "132308 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "132308 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser)",
            "value": 2749,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "398174 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 2749,
            "unit": "ns/op",
            "extra": "398174 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "398174 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "398174 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser)",
            "value": 42.42,
            "unit": "ns/op\t      80 B/op\t       1 allocs/op",
            "extra": "26800004 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 42.42,
            "unit": "ns/op",
            "extra": "26800004 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 80,
            "unit": "B/op",
            "extra": "26800004 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "26800004 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser)",
            "value": 2.5,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "479495760 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 2.5,
            "unit": "ns/op",
            "extra": "479495760 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "479495760 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "479495760 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser)",
            "value": 1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser)",
            "value": 1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 4.511,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "266192432 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 4.511,
            "unit": "ns/op",
            "extra": "266192432 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "266192432 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "266192432 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 3.145,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "384029030 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 3.145,
            "unit": "ns/op",
            "extra": "384029030 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "384029030 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "384029030 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 96.62,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "12102147 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 96.62,
            "unit": "ns/op",
            "extra": "12102147 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "12102147 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "12102147 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 102.7,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "11574981 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 102.7,
            "unit": "ns/op",
            "extra": "11574981 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "11574981 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "11574981 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 5.271,
            "unit": "ns/op\t      21 B/op\t       0 allocs/op",
            "extra": "216337741 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 5.271,
            "unit": "ns/op",
            "extra": "216337741 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 21,
            "unit": "B/op",
            "extra": "216337741 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "216337741 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 2.19,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "547368049 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 2.19,
            "unit": "ns/op",
            "extra": "547368049 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "547368049 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "547368049 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 109.5,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "10401978 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 109.5,
            "unit": "ns/op",
            "extra": "10401978 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "10401978 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "10401978 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 29364,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "40798 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 29364,
            "unit": "ns/op",
            "extra": "40798 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "40798 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "40798 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test)",
            "value": 59666,
            "unit": "ns/op\t   18386 B/op\t     619 allocs/op",
            "extra": "20083 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 59666,
            "unit": "ns/op",
            "extra": "20083 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 18386,
            "unit": "B/op",
            "extra": "20083 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 619,
            "unit": "allocs/op",
            "extra": "20083 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test)",
            "value": 168612,
            "unit": "ns/op\t   45909 B/op\t    1674 allocs/op",
            "extra": "6607 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 168612,
            "unit": "ns/op",
            "extra": "6607 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 45909,
            "unit": "B/op",
            "extra": "6607 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 1674,
            "unit": "allocs/op",
            "extra": "6607 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test)",
            "value": 6835,
            "unit": "ns/op\t    4408 B/op\t      85 allocs/op",
            "extra": "177022 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 6835,
            "unit": "ns/op",
            "extra": "177022 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 4408,
            "unit": "B/op",
            "extra": "177022 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "177022 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test)",
            "value": 10704,
            "unit": "ns/op\t    5336 B/op\t     131 allocs/op",
            "extra": "115434 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 10704,
            "unit": "ns/op",
            "extra": "115434 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 5336,
            "unit": "B/op",
            "extra": "115434 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "115434 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test)",
            "value": 10793,
            "unit": "ns/op\t    5712 B/op\t     122 allocs/op",
            "extra": "109310 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 10793,
            "unit": "ns/op",
            "extra": "109310 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 5712,
            "unit": "B/op",
            "extra": "109310 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "109310 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test)",
            "value": 5080,
            "unit": "ns/op\t    3941 B/op\t      54 allocs/op",
            "extra": "234262 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 5080,
            "unit": "ns/op",
            "extra": "234262 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 3941,
            "unit": "B/op",
            "extra": "234262 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "234262 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8dcb2dd768a432a751e48e820819d2fabc5771aa",
          "message": "chore(deps): Bump mathieudutour/github-tag-action from 6.2 to 7 (#33)\n\nBumps [mathieudutour/github-tag-action](https://github.com/mathieudutour/github-tag-action) from 6.2 to 7.\n- [Release notes](https://github.com/mathieudutour/github-tag-action/releases)\n- [Changelog](https://github.com/mathieudutour/github-tag-action/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/mathieudutour/github-tag-action/compare/v6.2...v7)\n\n---\nupdated-dependencies:\n- dependency-name: mathieudutour/github-tag-action\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-28T18:49:56+01:00",
          "tree_id": "8bd95073fa347493e155d29dca788f7539faa0f2",
          "url": "https://github.com/rm-hull/jasengo/commit/8dcb2dd768a432a751e48e820819d2fabc5771aa"
        },
        "date": 1790617975637,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser)",
            "value": 75426,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "15891 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 75426,
            "unit": "ns/op",
            "extra": "15891 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "15891 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "15891 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser)",
            "value": 109295,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 109295,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser)",
            "value": 113,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "10849045 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 113,
            "unit": "ns/op",
            "extra": "10849045 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "10849045 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10849045 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser)",
            "value": 437.6,
            "unit": "ns/op\t     112 B/op\t       1 allocs/op",
            "extra": "2731902 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 437.6,
            "unit": "ns/op",
            "extra": "2731902 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 112,
            "unit": "B/op",
            "extra": "2731902 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2731902 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser)",
            "value": 55605,
            "unit": "ns/op\t   12288 B/op\t       1 allocs/op",
            "extra": "21583 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 55605,
            "unit": "ns/op",
            "extra": "21583 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 12288,
            "unit": "B/op",
            "extra": "21583 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "21583 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser)",
            "value": 6834,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "181154 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 6834,
            "unit": "ns/op",
            "extra": "181154 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "181154 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "181154 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser)",
            "value": 7196,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "168344 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7196,
            "unit": "ns/op",
            "extra": "168344 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "168344 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "168344 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser)",
            "value": 6161,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "190606 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 6161,
            "unit": "ns/op",
            "extra": "190606 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "190606 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "190606 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser)",
            "value": 6996,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "173796 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 6996,
            "unit": "ns/op",
            "extra": "173796 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "173796 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "173796 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser)",
            "value": 7199,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "173670 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7199,
            "unit": "ns/op",
            "extra": "173670 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "173670 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "173670 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser)",
            "value": 11464,
            "unit": "ns/op\t   19912 B/op\t      14 allocs/op",
            "extra": "101048 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 11464,
            "unit": "ns/op",
            "extra": "101048 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 19912,
            "unit": "B/op",
            "extra": "101048 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 14,
            "unit": "allocs/op",
            "extra": "101048 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser)",
            "value": 7089,
            "unit": "ns/op\t   11664 B/op\t      11 allocs/op",
            "extra": "172374 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7089,
            "unit": "ns/op",
            "extra": "172374 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11664,
            "unit": "B/op",
            "extra": "172374 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "172374 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser)",
            "value": 29810,
            "unit": "ns/op\t   24584 B/op\t      21 allocs/op",
            "extra": "41424 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 29810,
            "unit": "ns/op",
            "extra": "41424 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 24584,
            "unit": "B/op",
            "extra": "41424 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "41424 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser)",
            "value": 7111,
            "unit": "ns/op\t   11768 B/op\t      13 allocs/op",
            "extra": "159915 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7111,
            "unit": "ns/op",
            "extra": "159915 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11768,
            "unit": "B/op",
            "extra": "159915 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "159915 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser)",
            "value": 6954,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "175972 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 6954,
            "unit": "ns/op",
            "extra": "175972 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "175972 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "175972 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser)",
            "value": 7061,
            "unit": "ns/op\t   11704 B/op\t      13 allocs/op",
            "extra": "171226 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7061,
            "unit": "ns/op",
            "extra": "171226 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11704,
            "unit": "B/op",
            "extra": "171226 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "171226 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser)",
            "value": 7156,
            "unit": "ns/op\t   11720 B/op\t      10 allocs/op",
            "extra": "166380 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7156,
            "unit": "ns/op",
            "extra": "166380 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11720,
            "unit": "B/op",
            "extra": "166380 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "166380 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser)",
            "value": 12743,
            "unit": "ns/op\t   13030 B/op\t      11 allocs/op",
            "extra": "80150 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 12743,
            "unit": "ns/op",
            "extra": "80150 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 13030,
            "unit": "B/op",
            "extra": "80150 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "80150 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser)",
            "value": 13579,
            "unit": "ns/op\t   13160 B/op\t      11 allocs/op",
            "extra": "87279 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 13579,
            "unit": "ns/op",
            "extra": "87279 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 13160,
            "unit": "B/op",
            "extra": "87279 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "87279 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser)",
            "value": 7249,
            "unit": "ns/op\t   11736 B/op\t      13 allocs/op",
            "extra": "162385 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7249,
            "unit": "ns/op",
            "extra": "162385 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11736,
            "unit": "B/op",
            "extra": "162385 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "162385 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser)",
            "value": 7302,
            "unit": "ns/op\t   11720 B/op\t      12 allocs/op",
            "extra": "160825 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7302,
            "unit": "ns/op",
            "extra": "160825 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11720,
            "unit": "B/op",
            "extra": "160825 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "160825 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser)",
            "value": 7057,
            "unit": "ns/op\t   11644 B/op\t      10 allocs/op",
            "extra": "169221 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7057,
            "unit": "ns/op",
            "extra": "169221 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11644,
            "unit": "B/op",
            "extra": "169221 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "169221 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser)",
            "value": 12068,
            "unit": "ns/op\t   19976 B/op\t      16 allocs/op",
            "extra": "99238 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 12068,
            "unit": "ns/op",
            "extra": "99238 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 19976,
            "unit": "B/op",
            "extra": "99238 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 16,
            "unit": "allocs/op",
            "extra": "99238 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser)",
            "value": 30259,
            "unit": "ns/op\t   17786 B/op\t      50 allocs/op",
            "extra": "39057 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 30259,
            "unit": "ns/op",
            "extra": "39057 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17786,
            "unit": "B/op",
            "extra": "39057 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 50,
            "unit": "allocs/op",
            "extra": "39057 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser)",
            "value": 7098,
            "unit": "ns/op\t   11736 B/op\t      11 allocs/op",
            "extra": "171715 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7098,
            "unit": "ns/op",
            "extra": "171715 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11736,
            "unit": "B/op",
            "extra": "171715 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "171715 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser)",
            "value": 7100,
            "unit": "ns/op\t   11656 B/op\t      10 allocs/op",
            "extra": "165423 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7100,
            "unit": "ns/op",
            "extra": "165423 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11656,
            "unit": "B/op",
            "extra": "165423 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "165423 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser)",
            "value": 6955,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "174507 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 6955,
            "unit": "ns/op",
            "extra": "174507 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "174507 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "174507 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser)",
            "value": 1857,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "595407 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1857,
            "unit": "ns/op",
            "extra": "595407 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "595407 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "595407 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser)",
            "value": 32.43,
            "unit": "ns/op\t      80 B/op\t       1 allocs/op",
            "extra": "36098814 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 32.43,
            "unit": "ns/op",
            "extra": "36098814 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 80,
            "unit": "B/op",
            "extra": "36098814 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "36098814 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser)",
            "value": 1.644,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "731458335 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1.644,
            "unit": "ns/op",
            "extra": "731458335 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "731458335 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "731458335 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser)",
            "value": 1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser)",
            "value": 1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 3.831,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "312783309 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 3.831,
            "unit": "ns/op",
            "extra": "312783309 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "312783309 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "312783309 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 2.458,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "488343136 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 2.458,
            "unit": "ns/op",
            "extra": "488343136 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "488343136 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "488343136 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 75.14,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "15798819 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 75.14,
            "unit": "ns/op",
            "extra": "15798819 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "15798819 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "15798819 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 76.84,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "15147879 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 76.84,
            "unit": "ns/op",
            "extra": "15147879 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "15147879 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "15147879 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 3.127,
            "unit": "ns/op\t      24 B/op\t       0 allocs/op",
            "extra": "372697220 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 3.127,
            "unit": "ns/op",
            "extra": "372697220 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 24,
            "unit": "B/op",
            "extra": "372697220 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "372697220 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 1.641,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "730856728 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 1.641,
            "unit": "ns/op",
            "extra": "730856728 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "730856728 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "730856728 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 87.49,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "13265217 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 87.49,
            "unit": "ns/op",
            "extra": "13265217 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "13265217 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "13265217 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 24785,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "47793 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 24785,
            "unit": "ns/op",
            "extra": "47793 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "47793 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "47793 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test)",
            "value": 41845,
            "unit": "ns/op\t   18418 B/op\t     619 allocs/op",
            "extra": "28551 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 41845,
            "unit": "ns/op",
            "extra": "28551 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 18418,
            "unit": "B/op",
            "extra": "28551 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 619,
            "unit": "allocs/op",
            "extra": "28551 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test)",
            "value": 119583,
            "unit": "ns/op\t   45853 B/op\t    1674 allocs/op",
            "extra": "9798 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 119583,
            "unit": "ns/op",
            "extra": "9798 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 45853,
            "unit": "B/op",
            "extra": "9798 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 1674,
            "unit": "allocs/op",
            "extra": "9798 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test)",
            "value": 4833,
            "unit": "ns/op\t    4408 B/op\t      85 allocs/op",
            "extra": "256132 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 4833,
            "unit": "ns/op",
            "extra": "256132 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 4408,
            "unit": "B/op",
            "extra": "256132 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "256132 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test)",
            "value": 7105,
            "unit": "ns/op\t    5336 B/op\t     131 allocs/op",
            "extra": "166826 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 7105,
            "unit": "ns/op",
            "extra": "166826 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 5336,
            "unit": "B/op",
            "extra": "166826 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "166826 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test)",
            "value": 7700,
            "unit": "ns/op\t    5712 B/op\t     122 allocs/op",
            "extra": "156594 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 7700,
            "unit": "ns/op",
            "extra": "156594 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 5712,
            "unit": "B/op",
            "extra": "156594 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "156594 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test)",
            "value": 3742,
            "unit": "ns/op\t    3941 B/op\t      54 allocs/op",
            "extra": "329089 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 3742,
            "unit": "ns/op",
            "extra": "329089 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 3941,
            "unit": "B/op",
            "extra": "329089 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "329089 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "rm_hull@yahoo.co.uk",
            "name": "Richard Hull",
            "username": "rm-hull"
          },
          "committer": {
            "email": "rm_hull@yahoo.co.uk",
            "name": "Richard Hull",
            "username": "rm-hull"
          },
          "distinct": true,
          "id": "ca3e3297bd4f93cd6a55ed0f38041f5efd71e620",
          "message": "chore: bump Go version to 1.27",
          "timestamp": "2026-09-28T18:54:09+01:00",
          "tree_id": "3091c3f196bb4c9835369259498c64e4a1df6135",
          "url": "https://github.com/rm-hull/jasengo/commit/ca3e3297bd4f93cd6a55ed0f38041f5efd71e620"
        },
        "date": 1790618254478,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser)",
            "value": 134391,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "8184 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 134391,
            "unit": "ns/op",
            "extra": "8184 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "8184 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "8184 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser)",
            "value": 156824,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "8060 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 156824,
            "unit": "ns/op",
            "extra": "8060 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "8060 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "8060 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser)",
            "value": 167.9,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "6930532 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 167.9,
            "unit": "ns/op",
            "extra": "6930532 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "6930532 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "6930532 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser)",
            "value": 537.9,
            "unit": "ns/op\t     112 B/op\t       1 allocs/op",
            "extra": "2216000 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 537.9,
            "unit": "ns/op",
            "extra": "2216000 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 112,
            "unit": "B/op",
            "extra": "2216000 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2216000 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser)",
            "value": 66303,
            "unit": "ns/op\t   12288 B/op\t       1 allocs/op",
            "extra": "18015 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 66303,
            "unit": "ns/op",
            "extra": "18015 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 12288,
            "unit": "B/op",
            "extra": "18015 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "18015 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser)",
            "value": 8732,
            "unit": "ns/op\t   11624 B/op\t       8 allocs/op",
            "extra": "127136 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8732,
            "unit": "ns/op",
            "extra": "127136 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11624,
            "unit": "B/op",
            "extra": "127136 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "127136 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser)",
            "value": 9297,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "129984 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9297,
            "unit": "ns/op",
            "extra": "129984 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "129984 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "129984 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser)",
            "value": 7960,
            "unit": "ns/op\t   11624 B/op\t       8 allocs/op",
            "extra": "146943 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7960,
            "unit": "ns/op",
            "extra": "146943 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11624,
            "unit": "B/op",
            "extra": "146943 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "146943 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser)",
            "value": 9258,
            "unit": "ns/op\t   11624 B/op\t       8 allocs/op",
            "extra": "129974 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9258,
            "unit": "ns/op",
            "extra": "129974 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11624,
            "unit": "B/op",
            "extra": "129974 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "129974 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser)",
            "value": 10137,
            "unit": "ns/op\t   11624 B/op\t       8 allocs/op",
            "extra": "128707 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 10137,
            "unit": "ns/op",
            "extra": "128707 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11624,
            "unit": "B/op",
            "extra": "128707 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "128707 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser)",
            "value": 15979,
            "unit": "ns/op\t   19912 B/op\t      14 allocs/op",
            "extra": "74229 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 15979,
            "unit": "ns/op",
            "extra": "74229 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 19912,
            "unit": "B/op",
            "extra": "74229 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 14,
            "unit": "allocs/op",
            "extra": "74229 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser)",
            "value": 9597,
            "unit": "ns/op\t   11664 B/op\t      11 allocs/op",
            "extra": "126074 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9597,
            "unit": "ns/op",
            "extra": "126074 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11664,
            "unit": "B/op",
            "extra": "126074 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "126074 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser)",
            "value": 31713,
            "unit": "ns/op\t   24584 B/op\t      21 allocs/op",
            "extra": "37826 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 31713,
            "unit": "ns/op",
            "extra": "37826 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 24584,
            "unit": "B/op",
            "extra": "37826 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "37826 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser)",
            "value": 9606,
            "unit": "ns/op\t   11768 B/op\t      13 allocs/op",
            "extra": "126931 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9606,
            "unit": "ns/op",
            "extra": "126931 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11768,
            "unit": "B/op",
            "extra": "126931 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "126931 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser)",
            "value": 9356,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "130610 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9356,
            "unit": "ns/op",
            "extra": "130610 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "130610 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "130610 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser)",
            "value": 9418,
            "unit": "ns/op\t   11704 B/op\t      13 allocs/op",
            "extra": "127305 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9418,
            "unit": "ns/op",
            "extra": "127305 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11704,
            "unit": "B/op",
            "extra": "127305 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "127305 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser)",
            "value": 9572,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "124584 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9572,
            "unit": "ns/op",
            "extra": "124584 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "124584 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "124584 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser)",
            "value": 15934,
            "unit": "ns/op\t   13032 B/op\t      11 allocs/op",
            "extra": "73423 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 15934,
            "unit": "ns/op",
            "extra": "73423 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 13032,
            "unit": "B/op",
            "extra": "73423 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "73423 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser)",
            "value": 17248,
            "unit": "ns/op\t   13163 B/op\t      11 allocs/op",
            "extra": "67664 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 17248,
            "unit": "ns/op",
            "extra": "67664 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 13163,
            "unit": "B/op",
            "extra": "67664 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "67664 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser)",
            "value": 9819,
            "unit": "ns/op\t   11736 B/op\t      13 allocs/op",
            "extra": "110268 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9819,
            "unit": "ns/op",
            "extra": "110268 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11736,
            "unit": "B/op",
            "extra": "110268 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "110268 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser)",
            "value": 9542,
            "unit": "ns/op\t   11720 B/op\t      12 allocs/op",
            "extra": "125433 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9542,
            "unit": "ns/op",
            "extra": "125433 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11720,
            "unit": "B/op",
            "extra": "125433 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "125433 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser)",
            "value": 9275,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "127099 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9275,
            "unit": "ns/op",
            "extra": "127099 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "127099 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "127099 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser)",
            "value": 16349,
            "unit": "ns/op\t   19968 B/op\t      15 allocs/op",
            "extra": "73686 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 16349,
            "unit": "ns/op",
            "extra": "73686 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 19968,
            "unit": "B/op",
            "extra": "73686 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 15,
            "unit": "allocs/op",
            "extra": "73686 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser)",
            "value": 37340,
            "unit": "ns/op\t   17815 B/op\t      50 allocs/op",
            "extra": "32229 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 37340,
            "unit": "ns/op",
            "extra": "32229 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17815,
            "unit": "B/op",
            "extra": "32229 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 50,
            "unit": "allocs/op",
            "extra": "32229 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser)",
            "value": 9399,
            "unit": "ns/op\t   11736 B/op\t      11 allocs/op",
            "extra": "127472 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9399,
            "unit": "ns/op",
            "extra": "127472 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11736,
            "unit": "B/op",
            "extra": "127472 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "127472 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser)",
            "value": 9468,
            "unit": "ns/op\t   11656 B/op\t      10 allocs/op",
            "extra": "125251 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9468,
            "unit": "ns/op",
            "extra": "125251 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11656,
            "unit": "B/op",
            "extra": "125251 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "125251 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser)",
            "value": 9304,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "128125 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 9304,
            "unit": "ns/op",
            "extra": "128125 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "128125 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "128125 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser)",
            "value": 2789,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "588828 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 2789,
            "unit": "ns/op",
            "extra": "588828 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "588828 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "588828 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser)",
            "value": 30.99,
            "unit": "ns/op\t      80 B/op\t       1 allocs/op",
            "extra": "35446328 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 30.99,
            "unit": "ns/op",
            "extra": "35446328 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 80,
            "unit": "B/op",
            "extra": "35446328 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "35446328 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser)",
            "value": 1.876,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "639318571 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1.876,
            "unit": "ns/op",
            "extra": "639318571 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "639318571 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "639318571 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser)",
            "value": 1.559,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "769447120 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1.559,
            "unit": "ns/op",
            "extra": "769447120 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "769447120 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "769447120 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser)",
            "value": 0.6238,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 0.6238,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 4.445,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "269784939 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 4.445,
            "unit": "ns/op",
            "extra": "269784939 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "269784939 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "269784939 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 2.499,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "480188590 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 2.499,
            "unit": "ns/op",
            "extra": "480188590 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "480188590 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "480188590 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 98.65,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "11886448 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 98.65,
            "unit": "ns/op",
            "extra": "11886448 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "11886448 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "11886448 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 101.9,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "11812470 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 101.9,
            "unit": "ns/op",
            "extra": "11812470 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "11812470 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "11812470 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 4.69,
            "unit": "ns/op\t      24 B/op\t       0 allocs/op",
            "extra": "238593163 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 4.69,
            "unit": "ns/op",
            "extra": "238593163 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 24,
            "unit": "B/op",
            "extra": "238593163 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "238593163 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 1.924,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "621551492 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 1.924,
            "unit": "ns/op",
            "extra": "621551492 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "621551492 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "621551492 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 99.31,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "11393827 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 99.31,
            "unit": "ns/op",
            "extra": "11393827 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "11393827 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "11393827 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 22386,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "53599 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 22386,
            "unit": "ns/op",
            "extra": "53599 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "53599 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "53599 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test)",
            "value": 52887,
            "unit": "ns/op\t   18393 B/op\t     619 allocs/op",
            "extra": "22636 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 52887,
            "unit": "ns/op",
            "extra": "22636 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 18393,
            "unit": "B/op",
            "extra": "22636 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 619,
            "unit": "allocs/op",
            "extra": "22636 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test)",
            "value": 150112,
            "unit": "ns/op\t   45863 B/op\t    1674 allocs/op",
            "extra": "7852 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 150112,
            "unit": "ns/op",
            "extra": "7852 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 45863,
            "unit": "B/op",
            "extra": "7852 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 1674,
            "unit": "allocs/op",
            "extra": "7852 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test)",
            "value": 5876,
            "unit": "ns/op\t    4408 B/op\t      85 allocs/op",
            "extra": "202467 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 5876,
            "unit": "ns/op",
            "extra": "202467 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 4408,
            "unit": "B/op",
            "extra": "202467 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "202467 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test)",
            "value": 8850,
            "unit": "ns/op\t    5336 B/op\t     131 allocs/op",
            "extra": "135484 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 8850,
            "unit": "ns/op",
            "extra": "135484 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 5336,
            "unit": "B/op",
            "extra": "135484 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "135484 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test)",
            "value": 9965,
            "unit": "ns/op\t    5712 B/op\t     122 allocs/op",
            "extra": "124581 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 9965,
            "unit": "ns/op",
            "extra": "124581 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 5712,
            "unit": "B/op",
            "extra": "124581 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "124581 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test)",
            "value": 4589,
            "unit": "ns/op\t    3935 B/op\t      54 allocs/op",
            "extra": "261440 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 4589,
            "unit": "ns/op",
            "extra": "261440 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 3935,
            "unit": "B/op",
            "extra": "261440 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "261440 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4009499da3de8dd187b91777617a55e465faa6d9",
          "message": "chore(deps): Bump golangci/golangci-lint-action from 9 to 10 (#34)\n\nBumps [golangci/golangci-lint-action](https://github.com/golangci/golangci-lint-action) from 9 to 10.\n- [Release notes](https://github.com/golangci/golangci-lint-action/releases)\n- [Commits](https://github.com/golangci/golangci-lint-action/compare/v9...v10)\n\n---\nupdated-dependencies:\n- dependency-name: golangci/golangci-lint-action\n  dependency-version: '10'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-30T19:09:26Z",
          "tree_id": "c9aa5c280820deded6c88ff5b0c272931a16241d",
          "url": "https://github.com/rm-hull/jasengo/commit/4009499da3de8dd187b91777617a55e465faa6d9"
        },
        "date": 1798657950103,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser)",
            "value": 87732,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "13147 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 87732,
            "unit": "ns/op",
            "extra": "13147 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "13147 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "13147 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser)",
            "value": 114217,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 114217,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser)",
            "value": 114.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "10524151 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 114.6,
            "unit": "ns/op",
            "extra": "10524151 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "10524151 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10524151 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser)",
            "value": 402.9,
            "unit": "ns/op\t     112 B/op\t       1 allocs/op",
            "extra": "2989083 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 402.9,
            "unit": "ns/op",
            "extra": "2989083 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 112,
            "unit": "B/op",
            "extra": "2989083 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2989083 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser)",
            "value": 49381,
            "unit": "ns/op\t   12288 B/op\t       1 allocs/op",
            "extra": "24566 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 49381,
            "unit": "ns/op",
            "extra": "24566 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 12288,
            "unit": "B/op",
            "extra": "24566 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "24566 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser)",
            "value": 6375,
            "unit": "ns/op\t   11624 B/op\t       8 allocs/op",
            "extra": "187918 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 6375,
            "unit": "ns/op",
            "extra": "187918 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11624,
            "unit": "B/op",
            "extra": "187918 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "187918 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser)",
            "value": 6736,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "178134 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 6736,
            "unit": "ns/op",
            "extra": "178134 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "178134 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "178134 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser)",
            "value": 6058,
            "unit": "ns/op\t   11624 B/op\t       8 allocs/op",
            "extra": "200647 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 6058,
            "unit": "ns/op",
            "extra": "200647 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11624,
            "unit": "B/op",
            "extra": "200647 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "200647 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser)",
            "value": 6790,
            "unit": "ns/op\t   11624 B/op\t       8 allocs/op",
            "extra": "174674 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 6790,
            "unit": "ns/op",
            "extra": "174674 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11624,
            "unit": "B/op",
            "extra": "174674 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "174674 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser)",
            "value": 6936,
            "unit": "ns/op\t   11624 B/op\t       8 allocs/op",
            "extra": "174046 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 6936,
            "unit": "ns/op",
            "extra": "174046 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11624,
            "unit": "B/op",
            "extra": "174046 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "174046 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser)",
            "value": 11574,
            "unit": "ns/op\t   19912 B/op\t      14 allocs/op",
            "extra": "104757 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 11574,
            "unit": "ns/op",
            "extra": "104757 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 19912,
            "unit": "B/op",
            "extra": "104757 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 14,
            "unit": "allocs/op",
            "extra": "104757 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser)",
            "value": 7173,
            "unit": "ns/op\t   11664 B/op\t      11 allocs/op",
            "extra": "162166 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7173,
            "unit": "ns/op",
            "extra": "162166 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11664,
            "unit": "B/op",
            "extra": "162166 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "162166 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser)",
            "value": 24699,
            "unit": "ns/op\t   24584 B/op\t      21 allocs/op",
            "extra": "48876 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 24699,
            "unit": "ns/op",
            "extra": "48876 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 24584,
            "unit": "B/op",
            "extra": "48876 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "48876 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser)",
            "value": 7489,
            "unit": "ns/op\t   11768 B/op\t      13 allocs/op",
            "extra": "158832 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7489,
            "unit": "ns/op",
            "extra": "158832 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11768,
            "unit": "B/op",
            "extra": "158832 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "158832 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser)",
            "value": 7139,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "168360 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7139,
            "unit": "ns/op",
            "extra": "168360 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "168360 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "168360 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser)",
            "value": 7137,
            "unit": "ns/op\t   11704 B/op\t      13 allocs/op",
            "extra": "166287 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7137,
            "unit": "ns/op",
            "extra": "166287 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11704,
            "unit": "B/op",
            "extra": "166287 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "166287 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser)",
            "value": 7336,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "167214 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7336,
            "unit": "ns/op",
            "extra": "167214 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "167214 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "167214 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser)",
            "value": 12446,
            "unit": "ns/op\t   13044 B/op\t      11 allocs/op",
            "extra": "96337 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 12446,
            "unit": "ns/op",
            "extra": "96337 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 13044,
            "unit": "B/op",
            "extra": "96337 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "96337 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser)",
            "value": 13528,
            "unit": "ns/op\t   13180 B/op\t      11 allocs/op",
            "extra": "86880 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 13528,
            "unit": "ns/op",
            "extra": "86880 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 13180,
            "unit": "B/op",
            "extra": "86880 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "86880 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser)",
            "value": 7386,
            "unit": "ns/op\t   11736 B/op\t      13 allocs/op",
            "extra": "164266 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7386,
            "unit": "ns/op",
            "extra": "164266 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11736,
            "unit": "B/op",
            "extra": "164266 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "164266 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser)",
            "value": 7358,
            "unit": "ns/op\t   11720 B/op\t      12 allocs/op",
            "extra": "163164 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7358,
            "unit": "ns/op",
            "extra": "163164 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11720,
            "unit": "B/op",
            "extra": "163164 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "163164 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser)",
            "value": 7273,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "167360 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7273,
            "unit": "ns/op",
            "extra": "167360 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "167360 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "167360 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser)",
            "value": 13117,
            "unit": "ns/op\t   19968 B/op\t      15 allocs/op",
            "extra": "90459 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 13117,
            "unit": "ns/op",
            "extra": "90459 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 19968,
            "unit": "B/op",
            "extra": "90459 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 15,
            "unit": "allocs/op",
            "extra": "90459 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser)",
            "value": 29284,
            "unit": "ns/op\t   17797 B/op\t      50 allocs/op",
            "extra": "41324 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 29284,
            "unit": "ns/op",
            "extra": "41324 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17797,
            "unit": "B/op",
            "extra": "41324 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 50,
            "unit": "allocs/op",
            "extra": "41324 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser)",
            "value": 7171,
            "unit": "ns/op\t   11736 B/op\t      11 allocs/op",
            "extra": "160791 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7171,
            "unit": "ns/op",
            "extra": "160791 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11736,
            "unit": "B/op",
            "extra": "160791 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "160791 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser)",
            "value": 6928,
            "unit": "ns/op\t   11656 B/op\t      10 allocs/op",
            "extra": "175706 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 6928,
            "unit": "ns/op",
            "extra": "175706 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11656,
            "unit": "B/op",
            "extra": "175706 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "175706 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser)",
            "value": 6810,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "169638 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 6810,
            "unit": "ns/op",
            "extra": "169638 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "169638 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "169638 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser)",
            "value": 2055,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "607281 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 2055,
            "unit": "ns/op",
            "extra": "607281 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "607281 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "607281 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser)",
            "value": 25.19,
            "unit": "ns/op\t      80 B/op\t       1 allocs/op",
            "extra": "47697741 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 25.19,
            "unit": "ns/op",
            "extra": "47697741 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 80,
            "unit": "B/op",
            "extra": "47697741 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "47697741 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser)",
            "value": 1.497,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "796480617 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1.497,
            "unit": "ns/op",
            "extra": "796480617 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "796480617 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "796480617 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser)",
            "value": 1.033,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1.033,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser)",
            "value": 0.582,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 0.582,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 4.039,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "296139800 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 4.039,
            "unit": "ns/op",
            "extra": "296139800 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "296139800 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "296139800 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 1.982,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "605946543 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 1.982,
            "unit": "ns/op",
            "extra": "605946543 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "605946543 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "605946543 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 81.71,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "13940515 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 81.71,
            "unit": "ns/op",
            "extra": "13940515 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "13940515 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "13940515 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 79.49,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "14865234 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 79.49,
            "unit": "ns/op",
            "extra": "14865234 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "14865234 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "14865234 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 7.808,
            "unit": "ns/op\t      23 B/op\t       0 allocs/op",
            "extra": "156761263 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 7.808,
            "unit": "ns/op",
            "extra": "156761263 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 23,
            "unit": "B/op",
            "extra": "156761263 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "156761263 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 1.426,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "787374734 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 1.426,
            "unit": "ns/op",
            "extra": "787374734 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "787374734 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "787374734 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 97.29,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "11952516 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 97.29,
            "unit": "ns/op",
            "extra": "11952516 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "11952516 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "11952516 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 19922,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "60234 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 19922,
            "unit": "ns/op",
            "extra": "60234 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "60234 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "60234 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test)",
            "value": 40498,
            "unit": "ns/op\t   18409 B/op\t     619 allocs/op",
            "extra": "29149 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 40498,
            "unit": "ns/op",
            "extra": "29149 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 18409,
            "unit": "B/op",
            "extra": "29149 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 619,
            "unit": "allocs/op",
            "extra": "29149 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test)",
            "value": 113532,
            "unit": "ns/op\t   45853 B/op\t    1674 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 113532,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 45853,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 1674,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test)",
            "value": 4392,
            "unit": "ns/op\t    4408 B/op\t      85 allocs/op",
            "extra": "282130 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 4392,
            "unit": "ns/op",
            "extra": "282130 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 4408,
            "unit": "B/op",
            "extra": "282130 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "282130 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test)",
            "value": 6473,
            "unit": "ns/op\t    5336 B/op\t     131 allocs/op",
            "extra": "189564 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 6473,
            "unit": "ns/op",
            "extra": "189564 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 5336,
            "unit": "B/op",
            "extra": "189564 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "189564 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test)",
            "value": 7513,
            "unit": "ns/op\t    5712 B/op\t     122 allocs/op",
            "extra": "160184 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 7513,
            "unit": "ns/op",
            "extra": "160184 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 5712,
            "unit": "B/op",
            "extra": "160184 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "160184 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test)",
            "value": 3603,
            "unit": "ns/op\t    3933 B/op\t      54 allocs/op",
            "extra": "331886 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 3603,
            "unit": "ns/op",
            "extra": "331886 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 3933,
            "unit": "B/op",
            "extra": "331886 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "331886 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "rm_hull@yahoo.co.uk",
            "name": "Richard Hull",
            "username": "rm-hull"
          },
          "committer": {
            "email": "rm_hull@yahoo.co.uk",
            "name": "Richard Hull",
            "username": "rm-hull"
          },
          "distinct": true,
          "id": "55df843add4e45c4852a385eae641d11ee1c4c41",
          "message": "test(bench): add whitespace scaling expression benchmarks\n\nAdd benchmarks to evaluate expression parsing performance with and\nwithout whitespace at various term scales (16, 50, and 200 terms).",
          "timestamp": "2027-01-02T19:11:17Z",
          "tree_id": "b9d2f15b42290df535e45965d6af2e23128dc6ae",
          "url": "https://github.com/rm-hull/jasengo/commit/55df843add4e45c4852a385eae641d11ee1c4c41"
        },
        "date": 1798917237739,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser)",
            "value": 115027,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "10230 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 115027,
            "unit": "ns/op",
            "extra": "10230 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "10230 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRead (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "10230 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser)",
            "value": 162935,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "7473 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 162935,
            "unit": "ns/op",
            "extra": "7473 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "7473 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderReadWithLimit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7473 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser)",
            "value": 151.9,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "7617236 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 151.9,
            "unit": "ns/op",
            "extra": "7617236 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "7617236 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderCheckpointRollback (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7617236 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser)",
            "value": 467.6,
            "unit": "ns/op\t     112 B/op\t       1 allocs/op",
            "extra": "2506465 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 467.6,
            "unit": "ns/op",
            "extra": "2506465 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 112,
            "unit": "B/op",
            "extra": "2506465 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderSlice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2506465 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser)",
            "value": 60399,
            "unit": "ns/op\t   12288 B/op\t       1 allocs/op",
            "extra": "19657 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 60399,
            "unit": "ns/op",
            "extra": "19657 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 12288,
            "unit": "B/op",
            "extra": "19657 times\n4 procs"
          },
          {
            "name": "BenchmarkReaderRemaining (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "19657 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser)",
            "value": 8063,
            "unit": "ns/op\t   11624 B/op\t       8 allocs/op",
            "extra": "145725 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8063,
            "unit": "ns/op",
            "extra": "145725 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11624,
            "unit": "B/op",
            "extra": "145725 times\n4 procs"
          },
          {
            "name": "BenchmarkStringP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "145725 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser)",
            "value": 8515,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "138154 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8515,
            "unit": "ns/op",
            "extra": "138154 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "138154 times\n4 procs"
          },
          {
            "name": "BenchmarkChar (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "138154 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser)",
            "value": 7465,
            "unit": "ns/op\t   11624 B/op\t       8 allocs/op",
            "extra": "164808 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 7465,
            "unit": "ns/op",
            "extra": "164808 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11624,
            "unit": "B/op",
            "extra": "164808 times\n4 procs"
          },
          {
            "name": "BenchmarkDigit (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "164808 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser)",
            "value": 8467,
            "unit": "ns/op\t   11624 B/op\t       8 allocs/op",
            "extra": "137564 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8467,
            "unit": "ns/op",
            "extra": "137564 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11624,
            "unit": "B/op",
            "extra": "137564 times\n4 procs"
          },
          {
            "name": "BenchmarkSatisfy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "137564 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser)",
            "value": 8431,
            "unit": "ns/op\t   11624 B/op\t       8 allocs/op",
            "extra": "142462 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8431,
            "unit": "ns/op",
            "extra": "142462 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11624,
            "unit": "B/op",
            "extra": "142462 times\n4 procs"
          },
          {
            "name": "BenchmarkOneOf (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "142462 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser)",
            "value": 14187,
            "unit": "ns/op\t   19912 B/op\t      14 allocs/op",
            "extra": "85986 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 14187,
            "unit": "ns/op",
            "extra": "85986 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 19912,
            "unit": "B/op",
            "extra": "85986 times\n4 procs"
          },
          {
            "name": "BenchmarkWhitespace (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 14,
            "unit": "allocs/op",
            "extra": "85986 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser)",
            "value": 8693,
            "unit": "ns/op\t   11664 B/op\t      11 allocs/op",
            "extra": "139878 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8693,
            "unit": "ns/op",
            "extra": "139878 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11664,
            "unit": "B/op",
            "extra": "139878 times\n4 procs"
          },
          {
            "name": "BenchmarkMany (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "139878 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser)",
            "value": 30260,
            "unit": "ns/op\t   24584 B/op\t      21 allocs/op",
            "extra": "39546 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 30260,
            "unit": "ns/op",
            "extra": "39546 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 24584,
            "unit": "B/op",
            "extra": "39546 times\n4 procs"
          },
          {
            "name": "BenchmarkMany1 (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "39546 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser)",
            "value": 8890,
            "unit": "ns/op\t   11768 B/op\t      13 allocs/op",
            "extra": "134588 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8890,
            "unit": "ns/op",
            "extra": "134588 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11768,
            "unit": "B/op",
            "extra": "134588 times\n4 procs"
          },
          {
            "name": "BenchmarkChoice (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "134588 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser)",
            "value": 8470,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "138561 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8470,
            "unit": "ns/op",
            "extra": "138561 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "138561 times\n4 procs"
          },
          {
            "name": "BenchmarkMap (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "138561 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser)",
            "value": 8674,
            "unit": "ns/op\t   11704 B/op\t      13 allocs/op",
            "extra": "137127 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8674,
            "unit": "ns/op",
            "extra": "137127 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11704,
            "unit": "B/op",
            "extra": "137127 times\n4 procs"
          },
          {
            "name": "BenchmarkBind (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "137127 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser)",
            "value": 8682,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "135668 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8682,
            "unit": "ns/op",
            "extra": "135668 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "135668 times\n4 procs"
          },
          {
            "name": "BenchmarkSequence (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "135668 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser)",
            "value": 13859,
            "unit": "ns/op\t   13033 B/op\t      11 allocs/op",
            "extra": "85695 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 13859,
            "unit": "ns/op",
            "extra": "85695 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 13033,
            "unit": "B/op",
            "extra": "85695 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexP (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "85695 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser)",
            "value": 14876,
            "unit": "ns/op\t   13159 B/op\t      11 allocs/op",
            "extra": "81380 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 14876,
            "unit": "ns/op",
            "extra": "81380 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 13159,
            "unit": "B/op",
            "extra": "81380 times\n4 procs"
          },
          {
            "name": "BenchmarkRegexPComplex (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "81380 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser)",
            "value": 8942,
            "unit": "ns/op\t   11736 B/op\t      13 allocs/op",
            "extra": "137053 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8942,
            "unit": "ns/op",
            "extra": "137053 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11736,
            "unit": "B/op",
            "extra": "137053 times\n4 procs"
          },
          {
            "name": "BenchmarkSymbol (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "137053 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser)",
            "value": 8762,
            "unit": "ns/op\t   11720 B/op\t      12 allocs/op",
            "extra": "130830 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8762,
            "unit": "ns/op",
            "extra": "130830 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11720,
            "unit": "B/op",
            "extra": "130830 times\n4 procs"
          },
          {
            "name": "BenchmarkToken (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "130830 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser)",
            "value": 8496,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "139792 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8496,
            "unit": "ns/op",
            "extra": "139792 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "139792 times\n4 procs"
          },
          {
            "name": "BenchmarkOptional (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "139792 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser)",
            "value": 15013,
            "unit": "ns/op\t   19968 B/op\t      15 allocs/op",
            "extra": "79366 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 15013,
            "unit": "ns/op",
            "extra": "79366 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 19968,
            "unit": "B/op",
            "extra": "79366 times\n4 procs"
          },
          {
            "name": "BenchmarkSepBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 15,
            "unit": "allocs/op",
            "extra": "79366 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser)",
            "value": 31161,
            "unit": "ns/op\t   17801 B/op\t      50 allocs/op",
            "extra": "38299 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 31161,
            "unit": "ns/op",
            "extra": "38299 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 17801,
            "unit": "B/op",
            "extra": "38299 times\n4 procs"
          },
          {
            "name": "BenchmarkChainL (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 50,
            "unit": "allocs/op",
            "extra": "38299 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser)",
            "value": 8645,
            "unit": "ns/op\t   11736 B/op\t      11 allocs/op",
            "extra": "137944 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8645,
            "unit": "ns/op",
            "extra": "137944 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11736,
            "unit": "B/op",
            "extra": "137944 times\n4 procs"
          },
          {
            "name": "BenchmarkAttempt (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "137944 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser)",
            "value": 8624,
            "unit": "ns/op\t   11656 B/op\t      10 allocs/op",
            "extra": "138036 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8624,
            "unit": "ns/op",
            "extra": "138036 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11656,
            "unit": "B/op",
            "extra": "138036 times\n4 procs"
          },
          {
            "name": "BenchmarkNot (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "138036 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser)",
            "value": 8781,
            "unit": "ns/op\t   11640 B/op\t       9 allocs/op",
            "extra": "139423 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 8781,
            "unit": "ns/op",
            "extra": "139423 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 11640,
            "unit": "B/op",
            "extra": "139423 times\n4 procs"
          },
          {
            "name": "BenchmarkFollowedBy (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "139423 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser)",
            "value": 2816,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "462052 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 2816,
            "unit": "ns/op",
            "extra": "462052 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "462052 times\n4 procs"
          },
          {
            "name": "BenchmarkLocationTracking (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "462052 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser)",
            "value": 32.65,
            "unit": "ns/op\t      80 B/op\t       1 allocs/op",
            "extra": "37900646 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 32.65,
            "unit": "ns/op",
            "extra": "37900646 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 80,
            "unit": "B/op",
            "extra": "37900646 times\n4 procs"
          },
          {
            "name": "BenchmarkErrorCreation (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "37900646 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser)",
            "value": 1.712,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "749485449 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1.712,
            "unit": "ns/op",
            "extra": "749485449 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "749485449 times\n4 procs"
          },
          {
            "name": "BenchmarkPickBestError (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "749485449 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser)",
            "value": 1.017,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 1.017,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateResult (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser)",
            "value": 0.8145,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - ns/op",
            "value": 0.8145,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkAllocateState (github.com/rm-hull/jasengo/parser) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 7.442,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "161203414 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 7.442,
            "unit": "ns/op",
            "extra": "161203414 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "161203414 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "161203414 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 3.381,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "354869098 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 3.381,
            "unit": "ns/op",
            "extra": "354869098 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "354869098 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "354869098 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 112.8,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "10353264 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 112.8,
            "unit": "ns/op",
            "extra": "10353264 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "10353264 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "10353264 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 116,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "10168981 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 116,
            "unit": "ns/op",
            "extra": "10168981 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "10168981 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferSliceWrapAround (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "10168981 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 11.47,
            "unit": "ns/op\t      23 B/op\t       0 allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 11.47,
            "unit": "ns/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 23,
            "unit": "B/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferWrite (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 1.827,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "651427692 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 1.827,
            "unit": "ns/op",
            "extra": "651427692 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "651427692 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferRead (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "651427692 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 119.7,
            "unit": "ns/op\t     416 B/op\t       1 allocs/op",
            "extra": "8443488 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 119.7,
            "unit": "ns/op",
            "extra": "8443488 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 416,
            "unit": "B/op",
            "extra": "8443488 times\n4 procs"
          },
          {
            "name": "BenchmarkUnboundedBufferSlice (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "8443488 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer)",
            "value": 34493,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "34809 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - ns/op",
            "value": 34493,
            "unit": "ns/op",
            "extra": "34809 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "34809 times\n4 procs"
          },
          {
            "name": "BenchmarkRingBufferFullCycle (github.com/rm-hull/jasengo/internal/buffer) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "34809 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test)",
            "value": 49674,
            "unit": "ns/op\t   18413 B/op\t     619 allocs/op",
            "extra": "23965 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 49674,
            "unit": "ns/op",
            "extra": "23965 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 18413,
            "unit": "B/op",
            "extra": "23965 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogParse (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 619,
            "unit": "allocs/op",
            "extra": "23965 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test)",
            "value": 139001,
            "unit": "ns/op\t   45913 B/op\t    1674 allocs/op",
            "extra": "8048 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 139001,
            "unit": "ns/op",
            "extra": "8048 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 45913,
            "unit": "B/op",
            "extra": "8048 times\n4 procs"
          },
          {
            "name": "BenchmarkSyslogMultipleLines (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 1674,
            "unit": "allocs/op",
            "extra": "8048 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test)",
            "value": 5504,
            "unit": "ns/op\t    4408 B/op\t      85 allocs/op",
            "extra": "217347 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 5504,
            "unit": "ns/op",
            "extra": "217347 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 4408,
            "unit": "B/op",
            "extra": "217347 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExpr (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "217347 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test)",
            "value": 8477,
            "unit": "ns/op\t    5336 B/op\t     131 allocs/op",
            "extra": "145434 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 8477,
            "unit": "ns/op",
            "extra": "145434 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 5336,
            "unit": "B/op",
            "extra": "145434 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprComplex (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 131,
            "unit": "allocs/op",
            "extra": "145434 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Spaced/16 (github.com/rm-hull/jasengo/parser_test)",
            "value": 15894,
            "unit": "ns/op\t    7464 B/op\t     265 allocs/op",
            "extra": "74852 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Spaced/16 (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 15894,
            "unit": "ns/op",
            "extra": "74852 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Spaced/16 (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 7464,
            "unit": "B/op",
            "extra": "74852 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Spaced/16 (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 265,
            "unit": "allocs/op",
            "extra": "74852 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Unspaced/16 (github.com/rm-hull/jasengo/parser_test)",
            "value": 14156,
            "unit": "ns/op\t    7224 B/op\t     235 allocs/op",
            "extra": "84637 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Unspaced/16 (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 14156,
            "unit": "ns/op",
            "extra": "84637 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Unspaced/16 (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 7224,
            "unit": "B/op",
            "extra": "84637 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Unspaced/16 (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 235,
            "unit": "allocs/op",
            "extra": "84637 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Spaced/50 (github.com/rm-hull/jasengo/parser_test)",
            "value": 46546,
            "unit": "ns/op\t   17256 B/op\t     809 allocs/op",
            "extra": "25791 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Spaced/50 (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 46546,
            "unit": "ns/op",
            "extra": "25791 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Spaced/50 (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 17256,
            "unit": "B/op",
            "extra": "25791 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Spaced/50 (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 809,
            "unit": "allocs/op",
            "extra": "25791 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Unspaced/50 (github.com/rm-hull/jasengo/parser_test)",
            "value": 41232,
            "unit": "ns/op\t   16472 B/op\t     711 allocs/op",
            "extra": "29070 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Unspaced/50 (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 41232,
            "unit": "ns/op",
            "extra": "29070 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Unspaced/50 (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 16472,
            "unit": "B/op",
            "extra": "29070 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Unspaced/50 (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 711,
            "unit": "allocs/op",
            "extra": "29070 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Spaced/200 (github.com/rm-hull/jasengo/parser_test)",
            "value": 184379,
            "unit": "ns/op\t   63912 B/op\t    3210 allocs/op",
            "extra": "6625 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Spaced/200 (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 184379,
            "unit": "ns/op",
            "extra": "6625 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Spaced/200 (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 63912,
            "unit": "B/op",
            "extra": "6625 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Spaced/200 (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 3210,
            "unit": "allocs/op",
            "extra": "6625 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Unspaced/200 (github.com/rm-hull/jasengo/parser_test)",
            "value": 160045,
            "unit": "ns/op\t   57272 B/op\t    2811 allocs/op",
            "extra": "7226 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Unspaced/200 (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 160045,
            "unit": "ns/op",
            "extra": "7226 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Unspaced/200 (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 57272,
            "unit": "B/op",
            "extra": "7226 times\n4 procs"
          },
          {
            "name": "BenchmarkEvaluateExprWhitespaceScaling/Unspaced/200 (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 2811,
            "unit": "allocs/op",
            "extra": "7226 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test)",
            "value": 9167,
            "unit": "ns/op\t    5712 B/op\t     122 allocs/op",
            "extra": "131256 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 9167,
            "unit": "ns/op",
            "extra": "131256 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 5712,
            "unit": "B/op",
            "extra": "131256 times\n4 procs"
          },
          {
            "name": "BenchmarkParseAttributes (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 122,
            "unit": "allocs/op",
            "extra": "131256 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test)",
            "value": 4368,
            "unit": "ns/op\t    3937 B/op\t      54 allocs/op",
            "extra": "277777 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - ns/op",
            "value": 4368,
            "unit": "ns/op",
            "extra": "277777 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - B/op",
            "value": 3937,
            "unit": "B/op",
            "extra": "277777 times\n4 procs"
          },
          {
            "name": "BenchmarkParseDates (github.com/rm-hull/jasengo/parser_test) - allocs/op",
            "value": 54,
            "unit": "allocs/op",
            "extra": "277777 times\n4 procs"
          }
        ]
      }
    ]
  }
}