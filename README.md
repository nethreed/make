# `MAKE`
> NodeJS CLI Make Command Scripts

## Usage

### Install
> as development dependency almost always preferable

- to `dev` dependencies

```sh
npm install --save-dev @nethreed/make
```

- or shorthand

```sh
npm i -D @nethreed/make
```

### Example

- `scripts.js`: file with scripts

```js
import { stdout }               from "node:process"
import { Make, Text, Console }  from "@nethreed/make"

Make.commands({
    // `usage` is built in automatically; add project-specific commands below
    "hello-world": { run( ) { Make.exec( "node", ["-e", "console.log( 'hello, world' )"] ); }, },
    example: {
        info: "check Console and Text formatting helpers",
        run( ) {
            // basic styled console helpers
            Console.failure( "printed to stderr in red" );
            Console.success( "printed to stdout in green" );
            Console.comment( "printed to stdout in grey" );
            // formatted output (redirects to stderr if `f` or `w` was active during formatting):
            // \ _ : default (also used for any extra arguments)
            // \ c : comment (grey)
            // \ i : inspect (magenta)
            // \ h : heading (blue)
            // \ k : keyword (cyan)
            // \ s : success (green)
            // \ w : warning (yellow) redirects to stderr
            // \ f : failure (red) redirects to stderr
            // \ W : warning (yellow) into stdout
            // \ F : failure (red) into stdout
            const failedCode = 3;
            Console.format( "_cf", "status: ", "warning/error code ", failedCode, " (fallback default)" );
            // use uppercase `F` / `W` to print `red` / `yellow` text to `stdout` without redirecting to `stderr`
            Console.format( "_F", "stdout only: ", "red text on stdout" );
            // or call Text helpers directly and override the stream (`stderr` is default for `w` and `f`)
            const yellowText = Text.warning( "yellow text checked against stdout TTY", stdout );
            Console.default( yellowText );
        },
    },
    "error-status": {
        info: "check executing missing system command",
        run( ) { Make.exec( "this-command-does-not-exist" ); },
    },
    "node-failed": {
        info: "check subprocess exit with custom status code",
        run( ) { Make.exec( "node", ["-e", "process.exit( 42 )"] ); },
    },
    "node-throw": {
        info: "check subprocess throw uncaught error",
        run( ) { Make.exec( "node", ["-e", "throw new Error( 'boom' )"] ); },
    },
    "rm_fr-void": {
        info: "check remove with no arguments",
        run( ) { Make.rm_fr( ); }
    },
    "rm_fr-empty": {
        info: "check remove empty path",
        run( ) { Make.rm_fr( "" ); }
    },
    "rm_fr-cwd": {
        info: "check remove current working directory",
        run( ) { Make.rm_fr( "." ); }
    },
    "rm_fr-outside": {
        info: "check remove outside working directory",
        run( ) { Make.rm_fr( ".." ); }
    },

});
```

- `package.json`: add scripts to package file, and invoke them with `node --run [command]`

```json
    "scripts": {
        "usage": "node scripts.js usage",
        "example": "node scripts.js example",
        "hello-world": "node scripts.js hello-world",
        "error-status": "node scripts.js error-status",
        "node-failed": "node scripts.js node-failed",
        "node-throw": "node scripts.js node-throw",
        "rm_fr-void": "node scripts.js rm_fr-void",
        "rm_fr-empty": "node scripts.js rm_fr-empty",
        "rm_fr-cwd": "node scripts.js rm_fr-cwd",
        "rm_fr-outside": "node scripts.js rm_fr-outside",
        "not-exist": "node scripts.js script-not-exist"
    }
```

## [CONTRIBUTING](./CONTRIBUTING.md)
> Project Contribution Rules

## [LICENSE](./LICENSE) [Apache-2.0](./LICENSE.Apache-2.0.md) [NOTICE](./NOTICE)
> Project Copying Rules with attribution notice

###### each folder MAY contain README with additional materials
