/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("base_locations");
  collection.indexes.push("CREATE INDEX idx_base_locations_latitude ON base_locations (latitude)");
  collection.indexes.push("CREATE INDEX idx_base_locations_longitude ON base_locations (longitude)");
  return app.save(collection);
}, (app) => {
  try {
  const collection = app.findCollectionByNameOrId("base_locations");
  collection.indexes = collection.indexes.filter(idx => !idx.includes("idx_base_locations_latitude"));
  collection.indexes = collection.indexes.filter(idx => !idx.includes("idx_base_locations_longitude"));
  return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection not found, skipping revert");
      return;
    }
    throw e;
  }
})