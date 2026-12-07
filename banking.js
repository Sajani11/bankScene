const readline = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");

let bank = [{ id: 1, name: "Bank 1" }];
const user = [
  { id: 1, name: "abc xyz" },
  { id: 2, name: "saj ani" },
  { id: 3, name: "sani jih" },
  { id: 4, name: "saj xyz" },
];

function createBank(args) {
  bank = [...bank, args];
}

function viewOneBank(id) {
  return bank.find((element) => element.id === id);
}

function viewBanks() {
  bank.forEach((element) => {
    console.log("Id:", element.id, "| Name:", element.name);
  });
}

function updateBank(id, name, email) {
  bank = bank.map((element) =>
    element.id === id
      ? {
          ...element,
          ...(name !== undefined && { name: name.trim() }),
          ...(email !== undefined && { email: email.trim() }),
        }
      : element
  );
}

function deleteBank(id) {
  bank = bank.filter((element) => element.id !== id);
}

async function promptNum(rl, message) {
  const raw = await rl.question(message);
  if (raw.trim() === "") return null;
  const num = Number(raw);
  return Number.isNaN(num) ? null : num;
}

async function runMenu() {
  const rl = readline.createInterface({ input, output });

  try {
    while (true) {
      console.log("\nChoose an action:");
      console.log("1. view     - List all banks");
      console.log("2. viewOne  - Find bank by ID");
      console.log("3. create   - Create a bank");
      console.log("4. update   - Update bank name/email");
      console.log("5. delete   - Delete bank by ID");
      console.log("6. exit     - Quit");

      const choice = (await rl.question("Enter command or number: ")).trim();

      switch (choice) {
        case "1":
        case "view": {
          viewBanks();
          break;
        }
        case "2":
        case "viewOne": {
          const vid = await promptNum(rl, "Enter bank ID: ");
          if (vid === null) {
            console.log("Invalid bank ID");
            break;
          }
          console.log(viewOneBank(vid) ?? "Bank not found");
          break;
        }
        case "3":
        case "create": {
          const id = await promptNum(rl, "Enter new bank ID: ");
          const name = (await rl.question("Enter bank name: ")).trim();
          if (id === null || !name) {
            console.log("Invalid bank ID or name");
            break;
          }
          createBank({ id, name });
          console.log("Bank created.");
          break;
        }
        case "4":
        case "update": {
          const id = await promptNum(rl, "Enter bank ID to update: ");
          if (id === null) {
            console.log("Invalid bank ID");
            break;
          }
          const nameInput = await rl.question("Enter new name (or blank to skip): ");
          const emailInput = await rl.question("Enter new email (or blank to skip): ");
          updateBank(
            id,
            nameInput.trim() !== "" ? nameInput : undefined,
            emailInput.trim() !== "" ? emailInput : undefined
          );
          console.log("Bank updated.");
          break;
        }
        case "5":
        case "delete": {
          const dId = await promptNum(rl, "Enter bank ID to delete: ");
          if (dId === null) {
            console.log("Invalid bank ID");
            break;
          }
          deleteBank(dId);
          console.log("Bank deleted (if ID existed).");
          break;
        }
        case "6":
        case "exit": {
          console.log("Exiting...");
          return;
        }
        default: {
          console.log("Unknown choice:", choice);
        }
      }
    }
  } finally {
    rl.close();
  }
}

runMenu();