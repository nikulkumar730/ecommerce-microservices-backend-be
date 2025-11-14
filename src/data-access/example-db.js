module.exports = function ({
  cockroachDb,
  UnknownError,
  NotFoundError,
  buildQueryFromFilters,
  buildMultiSort,
}) {
  return {
    create,
    findById,
    findAll,
    update,
    remove,
  };

  async function create({ data, logger }) {
    try {
      const query = `
        INSERT INTO table_name (column1, column2)
        VALUES ($1, $2)
        RETURNING *
      `;
      const result = await cockroachDb.query(query, [
        data.column1,
        data.column2,
      ]);
      return result.rows[0];
    } catch (error) {
      logger.error("Error in create:", error);
      throw new UnknownError("Database Error");
    }
  }

  async function findById({ id, logger }) {
    try {
      const query = `SELECT * FROM table_name WHERE id = $1`;
      const result = await cockroachDb.query(query, [id]);
      if (result.rows.length === 0) {
        throw new NotFoundError("Record not found");
      }
      return result.rows[0];
    } catch (error) {
      logger.error("Error in findById:", error);
      throw error;
    }
  }

  async function findAll({ filters, sort, limit, offset, logger }) {
    try {
      const whereClause = buildQueryFromFilters(filters);
      const orderClause = buildMultiSort(sort);
      const query = `
        SELECT * FROM table_name
        ${whereClause}
        ${orderClause}
        LIMIT $1 OFFSET $2
      `;
      const result = await cockroachDb.query(query, [limit, offset]);
      return result.rows;
    } catch (error) {
      logger.error("Error in findAll:", error);
      throw new UnknownError("Database Error");
    }
  }

  async function update({ id, data, logger }) {
    try {
      const query = `
        UPDATE table_name
        SET column1 = $1, column2 = $2, updated_at = NOW()
        WHERE id = $3
        RETURNING *
      `;
      const result = await cockroachDb.query(query, [
        data.column1,
        data.column2,
        id,
      ]);
      if (result.rows.length === 0) {
        throw new NotFoundError("Record not found");
      }
      return result.rows[0];
    } catch (error) {
      logger.error("Error in update:", error);
      throw error;
    }
  }

  async function remove({ id, logger }) {
    try {
      const query = `DELETE FROM table_name WHERE id = $1 RETURNING *`;
      const result = await cockroachDb.query(query, [id]);
      if (result.rows.length === 0) {
        throw new NotFoundError("Record not found");
      }
      return result.rows[0];
    } catch (error) {
      logger.error("Error in remove:", error);
      throw error;
    }
  }
};
