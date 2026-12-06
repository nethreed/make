import { execFileSync } from "node:child_process"
import { argv, exit }   from "node:process"
import { styleText }    from "node:util"

const [, , target = "usage", ...extraArgs] = argv;
// magic values
// -- numbers
const Zero = 0;
const Exit_Success = 0;
const Exit_Failure = 1;
// -- color strings
const Color_Comment = "grey";
const Color_Failure = "red";
const Color_Success = "green";

const Max_Usage_Padding_Length = 16;
// export
export function ne3_text_default( text ) { return String( text ); }
export function ne3_text_comment( text ) { return styleText( [Color_Comment], String( text )); }
export function ne3_text_failure( text ) { return styleText( [Color_Failure], String( text )); }
export function ne3_text_success( text ) { return styleText( [Color_Success], String( text )); }

export function ne3_console_default( text ) { console.log( ne3_text_default( text )); }
export function ne3_console_success( text ) { console.log( ne3_text_success( text )); }
export function ne3_console_comment( text ) { console.log( ne3_text_comment( text )); }
export function ne3_console_failure( text ) { console.error( ne3_text_failure( text )); }

const Text_Format_Map = Object.freeze({
    c: ne3_text_comment,
    f: ne3_text_failure,
    s: ne3_text_success,
    _: ne3_text_default,
});

export function ne3_text_format( formatString = "", ...textStrings ) {
    let text = "";
    const minCount = Math.min( formatString.length, textStrings.length );

    for ( let i = Zero; i < minCount; ++i ) {
        const formatFunc = Text_Format_Map[formatString[i]] ?? ne3_text_default;
        text += formatFunc( String( textStrings[i] ));
    }

    for ( let i = minCount; i < textStrings.length; ++i ) {
        text += ne3_text_default( String( textStrings[i] ));
    }

    return text.trimEnd( );
}

export function ne3_console_format( formatString, ...textStrings ) {
    const text = ne3_text_format( formatString, ...textStrings );
    const hasFailure = formatString.slice( Zero, textStrings.length ).includes( "f" );
    ( hasFailure ) ? console.error( text ) : console.log( text );
}

export function ne3_exec( command, args = [], extra = extraArgs ) { try {
    execFileSync( command, [...args, ...extra ], {
        stdio: "inherit",
    });
} catch ( error ) {
    const errorStatus = error.status ?? Exit_Failure;
    ne3_console_format( "_f_f", "failure command run '", command, `'\n${error.message} error status `, errorStatus );
    exit( errorStatus );
}}

export async function ne3_commands( extraCommands ) {
    const commands = {
        usage: {
            info: "show available project commands",
            run( ) {
                ne3_console_default( "usage: node --run [command]:" );
                const entries = Object.entries( commands );
                const maxLength = Math.max( Zero, ...entries.map(( [name] ) => Math.min( name.length, Max_Usage_Padding_Length )));

                for ( const [name, command] of entries ) {
                    if ( typeof command?.run !== "function" ) { continue; }
                    ne3_console_format( "_s_c", "\t", name.padEnd( maxLength ), ": ", command?.info ?? "" );
                }
            },
        },
        ...extraCommands,
    };

    const command = Object.hasOwn( commands, target ) ? commands[target] : undefined;

    if ( !command ) {
        ne3_console_format( "_f", "unknown command '", target, "'" );
        commands.usage.run( );
        exit( Exit_Failure );
    }

    if ( typeof command.run !== "function" ) {
        ne3_console_format( "_f", "not runnable command '", target, "'" );
        commands.usage.run( );
        exit( Exit_Failure );
    }

    if ( command.info ) { ne3_console_comment( command.info ); }

    await command.run( extraArgs );

    if ( target !== "usage" ) {
        ne3_console_format( "_s", "success command run '", target, "'" );
    }

    exit( Exit_Success );
}

export const Ne3Text = Object.freeze({
    comment : ne3_text_comment,
    default : ne3_text_default,
    failure : ne3_text_failure,
    format  : ne3_text_format,
    success : ne3_text_success,
});

export const Ne3Console = Object.freeze({
    comment : ne3_console_comment,
    default : ne3_console_default,
    failure : ne3_console_failure,
    format  : ne3_console_format,
    success : ne3_console_success,
});

export const Ne3Make = Object.freeze({
    commands        : ne3_commands,
    exec            : ne3_exec,
});

// Apache License 2.0
// NO WARRANTY OF ANY KIND see <http://www.apache.org/licenses/LICENSE-2.0>
// SPDX-License-Identifier: Apache-2.0
// lib: `make` NodeJS CLI Make Command Scripts
// Ⓒ Copyright (c) 2026 Oleg'Ease'Kharchuk ᦒ
