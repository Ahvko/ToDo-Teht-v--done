import { expect } from "chai";

describe("Testing basic database functionality", () => {
  it("should get all tasks", async () => {
    const response = await fetch("http://localhost:3001/");
    const data = await response.json();

    expect(response.status).to.equal(200);
    expect(data).to.be.an("array").that.is.not.empty;
    expect(data[0]).to.include.all.keys("id", "description");
  });

  it("should create a new task", async () => {
    const newTask = { description: "Test task" };
    const response = await fetch("http://localhost:3001/create", {
      method: "post",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task: newTask }),
    });
    const data = await response.json();
    expect(response.status).to.equal(201);
    expect(data).to.include.all.keys("id", "description");
    expect(data.description).to.equal(newTask.description);
  });

  it("should delete a task", async () => {
    const createRes = await fetch("http://localhost:3001/create", {
      method: "post",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task: { description: "temp-to-delete" } }),
    });
    const created = await createRes.json();
    expect(createRes.status).to.equal(201);

    const delRes = await fetch(`http://localhost:3001/delete/${created.id}`, {
      method: "delete",
    });
    const delData = await delRes.json();

    expect(delRes.status).to.equal(200);
    expect(delData).to.include.all.keys("id");
    // expect(Number(delData.id)).to.equal(Number(created.id));
  });

  it("should not create a new task without description", async () => {
    const response = await fetch("http://localhost:3001/create", {
      method: "post",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task: null }),
    });
    const data = await response.json();
    expect(response.status).to.equal(400);
    expect(data).to.include.all.keys("error");
  });
});
