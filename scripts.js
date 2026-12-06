import { Ne3Make, Ne3Console } from "./source/make.mjs"

Ne3Make.commands({
    // add project-specific commands here (`usage` is built in automatically)
    "example": {
        info: "hello, world",
        run( ) {
            // failure message, print to console error
            Ne3Console.failure( "prints to stderr in red color" );
            // success message
            Ne3Console.success( "print to stdout in green color" );
            // comment message
            Ne3Console.comment( "print to stdout in grey color" );
            // format message (is it contains `f` character prints to stderr)
            // \ f - failure
            // \ s - success
            // \ c - comment
            // \ _ - default (remaining strings printed also as default)
            const failedCode = 3;
            Ne3Console.format( "_cf", "print to stderr as 'f' in the printed format string ", "grey comment ", failedCode, " this also default" );
            Ne3Make.exec( "node", ["-e", "console.log( 'hello, world' )"] );
            Ne3Make.exec(  "rm", ["ghghgng.yh"] );
        }
    },
});

// Apache License 2.0
// NO WARRANTY OF ANY KIND see <http://www.apache.org/licenses/LICENSE-2.0>
// SPDX-License-Identifier: Apache-2.0
// lib: `make` NodeJS CLI Make Command Scripts
// Ⓒ Copyright (c) 2026 Oleg'Ease'Kharchuk ᦒ
