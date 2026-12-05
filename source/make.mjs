import { execFileSync } from "node:child_process"
import { argv, exit }   from "node:process"
import { styleText }    from "node:util"

const [, , target = "usage", ...extraArgs] = argv;

const Exit_Success = 0;
const Exit_Failure = 1;

export function ne3_console_log( text ) { console.log( text ); }
export function ne3_console_comment( text ) { console.log( styleText( ["grey"], text )); }
export function ne3_console_error( text ) { console.error( styleText( ["red"], text )); }

export function ne3_exec( command, args = [], extra = extraArgs ) { try {
    execFileSync( command, [...args, ...extra ], {
        stdio: "inherit",
    });
} catch ( error ) {
    ne3_console_error( error.message );
    exit( error.status ?? Exit_Failure );
}}

export async function ne3_commands( extraCommands ) {
    const commands = {
        usage: {
            info: "show available project commands",
            run( ) {
                ne3_console_log( "usage: node --run [command]:" );
                const entries = Object.entries( commands );
                const maxLength = Math.max( 0, ...entries.map(( [name] ) => Math.min( name.length, 16 )));

                for ( const [name, command] of entries ) {
                    ne3_console_log( `\t${name.padEnd( maxLength )}: ${command?.info ?? ""}` );
                }
            },
        },
        ...extraCommands,
    };

    const command = Object.hasOwn( commands, target ) ? commands[target] : undefined;

    if ( !command ) {
        ne3_console_error( `unknown command: ${target}` );
        commands.usage.run( );
        exit( Exit_Failure );
    }

    ne3_console_comment( command.info );
    await command.run( extraArgs );
    exit( Exit_Success );
}

export const Ne3Make = Object.freeze({
    console_log     : ne3_console_log,
    console_error   : ne3_console_error,
    console_comment : ne3_console_comment,
    exec            : ne3_exec,
    commands        : ne3_commands,
});

// Apache License 2.0
// NO WARRANTY OF ANY KIND see <http://www.apache.org/licenses/LICENSE-2.0>
// SPDX-License-Identifier: Apache-2.0
// lib: `make` NodeJS CLI Make Command Scripts
// Ⓒ Copyright (c) 2026 Oleg'Ease'Kharchuk ᦒ
