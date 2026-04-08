const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

async function main() {
    const rl = readline.createInterface({ input, output });

    try {
        let str = await rl.question('Enter a string: ');
        let length = str.length;

        // Iterates from the last index down to 0
        for (let i = length; i > 0; i--) {
            console.log(str[i - 1]);
        }
    } catch (err) {
        console.error("An error occurred:", err);
    } finally {
        rl.close(); // Crucial: This allows the program to end
    }
}

main();