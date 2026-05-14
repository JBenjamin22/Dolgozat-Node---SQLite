import Database from 'better-sqlite3';

const db = new Database('./data/posts.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL
  )
`);

const seedPosts = [
  {
    title: "A JavaScript alapjai",
    content: "A JavaScript az egyik legnépszerűbb programozási nyelv webfejlesztéshez."
  },
  {
    title: "Node.js backend fejlesztés",
    content: "A Node.js lehetővé teszi szerveroldali alkalmazások fejlesztését JavaScript használatával."
  },
  {
    title: "REST API tervezés",
    content: "A jól megtervezett REST API egyszerűbbé teszi az alkalmazások közötti kommunikációt."
  },
  {
    title: "Adatbázis kezelés SQLite-tal",
    content: "Az SQLite egy könnyű, beágyazott adatbázis motor kisebb projektekhez."
  }
];

const insert = db.prepare('INSERT INTO posts (title, content) VALUES (?, ?)');
for (const post of seedPosts) {
  insert.run(post.title, post.content);
}

export default db;

export function getAllPosts() {
  return db.prepare('SELECT * FROM posts').all();
}

export function getPostById(id) {
  return db.prepare('SELECT * FROM posts WHERE id = ?').get(id);
}

export function createPost(title, content) {
  const result = db.prepare('INSERT INTO posts (title, content) VALUES (?, ?)').run(title, content);
  return result.lastInsertRowid;
}

export function deletePost(id) {
  const result = db.prepare('DELETE FROM posts WHERE id = ?').run(id);
  return result.changes > 0;
}