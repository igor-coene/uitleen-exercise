import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("tool_links", (table) => {
    table.increments("id");
    table.integer("toolId").unsigned().notNullable()
      .references("id").inTable("tools").onDelete("CASCADE");

    table.string("title").notNullable();
    table.string("url", 500).notNullable();

    table.enum("type", ["manual", "tutorial"]).notNullable().defaultTo("manual");
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable("tool_links");
}