const results = [
  { name: "Valid login", status: "passed" },
  { name: "Invalid login", status: "failed" },
  { name: "Search", status: "passed" },
];

const failed = results.filter((result) => result.status === "failed");

for (const { name } of failed) {
  console.log(`Failed: ${name}`);
}
