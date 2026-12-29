import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("loans", (table) => {
    table.increments("id");
    table.integer("toolId").unsigned().notNullable()
      .references("id").inTable("tools").onDelete("CASCADE");
    table.integer("studentId").unsigned().notNullable()
      .references("id").inTable("students");

    table.string("lentAt").notNullable();
    table.string("returnedAt").nullable();
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable("loans");
}