describe("User API Tests", () => {
  beforeEach(() => {
    cy.fixture("users").as("userData");
  });

  it("create user", function () {
    cy.createUser(
      this.userData.create.firstName,
      this.userData.create.surName,
    ).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body.firstName).to.eq(this.userData.create.firstName);
      expect(res.body.surName).to.eq(this.userData.create.surName);
    });
  });

  it("edit user", function () {
    cy.createUser(
      this.userData.edit.before.firstName,
      this.userData.edit.before.surName,
    ).then((create) => {
      expect(create.status).to.eq(200);
      const userId = create.body.id;

      cy.editUser(
        userId,
        this.userData.edit.after.firstName,
        this.userData.edit.after.surName,
      ).then((update) => {
        expect(update.status).to.eq(200);
        expect(update.body.firstName).to.eq(this.userData.edit.after.firstName);
        expect(update.body.surName).to.eq(this.userData.edit.after.surName);
      });
    });
  });

  it("delete user", function () {
    cy.createUser(
      this.userData.delete.firstName,
      this.userData.delete.surName,
    ).then((create) => {
      expect(create.status).to.eq(200);
      const userId = create.body.id;

      cy.deleteUser(userId).then((del) => {
        expect(del.status).to.eq(200);

        cy.getUser(userId).then((get) => {
          expect(get.status).to.eq(400);
        });
      });
    });
  });
});
