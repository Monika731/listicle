import { pool } from './database.js';
import './dotenv.js';
import trailData from '../data/trail.js';


const createTrailsTable = async () => {
    const query = `
      DROP TABLE IF EXISTS trails;
  
      CREATE TABLE IF NOT EXISTS trails (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        slug VARCHAR(255) NOT NULL,
        location VARCHAR(255),
        distance VARCHAR(50),
        difficulty VARCHAR(50),
        elevationGain VARCHAR(50),
        image VARCHAR(255),
        description TEXT
      )
    `
    try {
      const res = await pool.query(query);
      console.log("🎉 trails table created successfully");
    } catch (err) {
      console.error("⚠️ error creating trails table", err);
    }
  };

  const seedTrailsTable = async () => {
    await createTrailsTable();
  
    trailData.forEach((trail) => {
      const insertQuery = {
        text: `INSERT INTO trails (name, slug, location, distance, difficulty, elevationGain, image, description) 
               VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`
      };
  
      const values = [
        trail.name,
        trail.slug,
        trail.location,
        trail.distance,
        trail.difficulty,
        trail.elevationGain,
        trail.image,
        trail.description
      ];
  
      pool.query(insertQuery, values, (err) => {
        if (err) {
          console.error("⚠️ error inserting trail", err);
          return;
        } else {
          console.log(`✅ ${trail.name} added successfully`);
        }
      });
    });
  };

  seedTrailsTable();


