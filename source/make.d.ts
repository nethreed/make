// interfaces
export interface TextStream {
    readonly writable: boolean;
    isTTY?: boolean;
    write( chunk: string ): boolean;
}

export interface MakeCommand {
    info?: string;
    run( extraArgs: string[] ): void | Promise< void >;
}

export type MakeCommandMap = Record< string, MakeCommand >;
// Text helpers
export function text_default( text: unknown ): string;
export function text_comment( text: unknown, stream?: TextStream ): string;
export function text_heading( text: unknown, stream?: TextStream ): string;
export function text_inspect( text: unknown, stream?: TextStream ): string;
export function text_keyword( text: unknown, stream?: TextStream ): string;
export function text_success( text: unknown, stream?: TextStream ): string;
export function text_warning( text: unknown, stream?: TextStream ): string;
export function text_failure( text: unknown, stream?: TextStream ): string;
export function text_format( formatString?: string, ...textStrings: unknown[] ): string;
// Console helpers
export function console_default( text: unknown ): void;
export function console_comment( text: unknown ): void;
export function console_inspect( text: unknown ): void;
export function console_heading( text: unknown ): void;
export function console_keyword( text: unknown ): void;
export function console_success( text: unknown ): void;
export function console_warning( text: unknown ): void;
export function console_failure( text: unknown ): void;
export function console_format( formatString?: string, ...textStrings: unknown[] ): void;
// Make helpers
export function exec( command: string, args?: string[], extra?: string[] ): void;
export function commands( extraCommands: MakeCommandMap ): Promise<void>;
export function remove_force_recursive( ...targetPaths: string[] ): void;
// namespace objects
export const Text: {
    readonly format     : typeof text_format;
    readonly default    : typeof text_default;
    readonly comment    : typeof text_comment;
    readonly inspect    : typeof text_inspect;
    readonly heading    : typeof text_heading;
    readonly keyword    : typeof text_keyword;
    readonly success    : typeof text_success;
    readonly warning    : typeof text_warning;
    readonly failure    : typeof text_failure;
};

export const Console: {
    readonly format     : typeof console_format;
    readonly default    : typeof console_default;
    readonly comment    : typeof console_comment;
    readonly inspect    : typeof console_inspect;
    readonly heading    : typeof console_heading;
    readonly keyword    : typeof console_keyword;
    readonly success    : typeof console_success;
    readonly warning    : typeof console_warning;
    readonly failure    : typeof console_failure;
};

export const Make: {
    readonly commands   : typeof commands;
    readonly exec       : typeof exec;
    readonly rm_fr      : typeof remove_force_recursive;
};

// Apache License 2.0
// NO WARRANTY OF ANY KIND see <http://www.apache.org/licenses/LICENSE-2.0>
// SPDX-License-Identifier: Apache-2.0
// lib: `make` NodeJS CLI Make Command Scripts
// Ⓒ Copyright (c) 2026 Oleg'Ease'Kharchuk ᦒ
