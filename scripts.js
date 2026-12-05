import { Ne3Make } from "./source/make.mjs"

Ne3Make.commands({
    // add project-specific commands here (`usage` is built in automatically)
    echo: {
        run( ) {
            Ne3Make.exec( "echo", ["test"] );
        }
    }
})

// Apache License 2.0
// NO WARRANTY OF ANY KIND see <http://www.apache.org/licenses/LICENSE-2.0>
// SPDX-License-Identifier: Apache-2.0
// lib: `make` NodeJS CLI Make Command Scripts
// Ⓒ Copyright (c) 2026 Oleg'Ease'Kharchuk ᦒ
