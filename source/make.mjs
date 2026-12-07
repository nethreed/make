import { execFileSync }                     from "node:child_process"
import { rmSync }                           from "node:fs"
import { resolve, sep }                     from "node:path"
import { argv, cwd, exit, stderr, stdout }  from "node:process"
import { styleText }                        from "node:util"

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
const Color_Warning = "yellow";
const Color_Keyword = "cyan";
const Color_Heading = "blue";
const Color_Inspect = "magenta";

const Max_Usage_Padding_Length = 16;
// export
// -- text
export function text_default( text ) { return String( text ); }
export function text_comment( text, stream = stdout ) { return styleText( [Color_Comment], String( text ), { stream }); }
export function text_heading( text, stream = stdout ) { return styleText( [Color_Heading], String( text ), { stream }); }
export function text_inspect( text, stream = stdout ) { return styleText( [Color_Inspect], String( text ), { stream }); }
export function text_keyword( text, stream = stdout ) { return styleText( [Color_Keyword], String( text ), { stream }); }
export function text_success( text, stream = stdout ) { return styleText( [Color_Success], String( text ), { stream }); }
export function text_warning( text, stream = stderr ) { return styleText( [Color_Warning], String( text ), { stream }); }
export function text_failure( text, stream = stderr ) { return styleText( [Color_Failure], String( text ), { stream }); }
// -- console
export function console_default( text ) { console.log( text_default( text )); }
export function console_comment( text ) { console.log( text_comment( text )); }
export function console_inspect( text ) { console.log( text_inspect( text )); }
export function console_heading( text ) { console.log( text_heading( text )); }
export function console_keyword( text ) { console.log( text_keyword( text )); }
export function console_success( text ) { console.log( text_success( text )); }
export function console_warning( text ) { console.warn( text_warning( text )); }
export function console_failure( text ) { console.error( text_failure( text )); }

const Text_Format_Map = Object.freeze({
    _: text_default,
    c: text_comment,
    i: text_inspect,
    h: text_heading,
    k: text_keyword,
    s: text_success,
    w: text_warning,
    f: text_failure,
    // NOTE: does not redirect formatting to `stderr` by default
    W: text_warning, // `console.warn`
    F: text_failure, // `console.error`
});

const OutputMode_ = Object.freeze({
    Default: Symbol( "Default" ),
    Warning: Symbol( "Warning" ),
    Failure: Symbol( "Failure" ),
});

function impl_Output_Mode( formatString ) {
    if ( formatString.includes( 'f' )) { return OutputMode_.Failure; }
    if ( formatString.includes( 'w' )) { return OutputMode_.Warning; }
    return OutputMode_.Default;
}

function impl_Text_Format( formatString, textStrings ) {
    const minCount = Math.min( formatString.length, textStrings.length );
    const mode = impl_Output_Mode( formatString.slice( Zero, minCount ));
    const stream = ( mode === OutputMode_.Default ) ? stdout : stderr;
    let text = "";

    for ( let i = Zero; i < minCount; ++i ) {
        const formatFunc = Text_Format_Map[formatString[i]] ?? text_default;
        text += formatFunc( String( textStrings[i] ), stream );
    }

    for ( let i = minCount; i < textStrings.length; ++i ) {
        text += text_default( String( textStrings[i] ));
    }

    return { mode, text };
}

export function text_format( formatString = "", ...textStrings ) {
    return impl_Text_Format( formatString, textStrings ).text;
}

export function console_format( formatString = "", ...textStrings ) {
    const { mode, text } = impl_Text_Format( formatString, textStrings );

    switch ( mode ) {
    case OutputMode_.Warning: { console.warn( text ); } break;
    case OutputMode_.Failure: { console.error( text ); } break;
        default: {
            console.log( text );
        } break;
    }
}
// -- helpers
export function remove_force_recursive( ...targetPaths ) {
    const who = "@nethreed/make remove_force_recursive(): ";

    if ( targetPaths.length === Zero ) {
        console_format( "_f", who, "target path is required" );
        exit( Exit_Failure );
    }

    const currWorkDir = cwd( );
    const cwdPrefix = currWorkDir.endsWith( sep ) ? currWorkDir : `${currWorkDir}${sep}`;

    for ( const targetPath of targetPaths ) {
        if ( typeof targetPath !== "string" || targetPath.trim( ) === "" ) {
            console_format( "_fcic", who, "target path is likely invalid: ", "'", String( targetPath ), "'" );
            exit( Exit_Failure );
        }

        const resolvedPath = resolve( targetPath );

        if ( resolvedPath === currWorkDir ) {
            console_format( "_f", who, "resolved path should not be current working directory" );
            exit( Exit_Failure );
        }

        if ( !resolvedPath.startsWith( cwdPrefix )) {
            console_format( "_fcic", who, "resolved path is outside working directory: ", "'", resolvedPath, "'" );
            exit( Exit_Failure );
        }

        rmSync( resolvedPath, { force: true, recursive: true });
    }
}

export function exec( command, args = [], extra = extraArgs ) { try {
    execFileSync( command, [...args, ...extra], {
        stdio: "inherit",
    });
} catch ( error ) {
    const errorStatus = error.status ?? Exit_Failure;
    console_format( "f_w_f", "failure command run ", "'", command, `'\n${error.message} error status `, errorStatus );
    exit( errorStatus );
}}

export async function commands( extraCommands ) {
    const commands = {
        usage: {
            info: "show available project commands",
            run( ) {
                console_format( "_kcWc", "usage: ", "node --run ", "[", "command", "]" );
                const entries = Object.entries( commands );
                const maxLength = Math.max( Zero, ...entries.map(( [name] ) => Math.min( name.length, Max_Usage_Padding_Length )));

                for ( const [name, command] of entries ) {
                    if ( typeof command?.run !== "function" ) { continue; }
                    console_format( "_W_c", "\t", name.padEnd( maxLength ), ": ", command?.info ?? "" );
                }
            },
        },
        ...extraCommands,
    };

    const command = Object.hasOwn( commands, target ) ? commands[target] : undefined;

    if ( !command ) {
        console_format( "f_i", "unknown command ", "'", target, "'" );
        commands.usage.run( );
        exit( Exit_Failure );
    }

    if ( typeof command.run !== "function" ) {
        console_format( "f_w", "not runnable command ", "'", target, "'" );
        commands.usage.run( );
        exit( Exit_Failure );
    }

    if ( command.info ) { console_comment( command.info ); }

    await command.run( extraArgs );

    if ( target !== "usage" ) {
        console_format( "s_W", "success command run ", "'", target, "'" );
    }

    exit( Exit_Success );
}

export const Text = Object.freeze({
    format  : text_format,
    default : text_default,
    comment : text_comment,
    inspect : text_inspect,
    heading : text_heading,
    keyword : text_keyword,
    success : text_success,
    warning : text_warning,
    failure : text_failure,
});

export const Console = Object.freeze({
    format  : console_format,
    default : console_default,
    comment : console_comment,
    inspect : console_inspect,
    heading : console_heading,
    keyword : console_keyword,
    success : console_success,
    warning : console_warning,
    failure : console_failure,
});

export const Make = Object.freeze({
    commands    : commands,
    exec        : exec,
    rm_fr       : remove_force_recursive,
});

// Apache License 2.0
// NO WARRANTY OF ANY KIND see <http://www.apache.org/licenses/LICENSE-2.0>
// SPDX-License-Identifier: Apache-2.0
// lib: `make` NodeJS CLI Make Command Scripts
// Ⓒ Copyright (c) 2026 Oleg'Ease'Kharchuk ᦒ
