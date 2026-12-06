# `MAKE`
> NodeJS CLI Make Command Scripts

## Usage

### Install

```sh
npm install @nethreed/make
```

### Example

```mjs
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
            Ne3Console.format( "_cf", "print to stderr as 'f' in the printed format string", "grey comment", failedCode, "this also default" );

            Ne3Make.exec( "node", ["-e", "console.log( 'hello, world' )"] );
        }
    },
});
```

## [CONTRIBUTING](./CONTRIBUTING.md)
> Project Contribution Rules

## [LICENSE](./LICENSE) [Apache-2.0](./LICENSE.Apache-2.0.md) [NOTICE](./NOTICE)
> Project Copying Rules with attribution notice

###### each folder MAY contain README with additional materials
