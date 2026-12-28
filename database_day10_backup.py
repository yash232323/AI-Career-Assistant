
import sqlite3
import json

DB_NAME = "career_assistant.db"


def get_connection():
    connection = sqlite3.connect(DB_NAME)
    connection.execute("PRAGMA foreign_keys = ON")
    return connection


def create_tables():
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS candidates (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            education TEXT NOT NULL,
            skills TEXT NOT NULL,
            target_role TEXT NOT NULL
        )
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS recommendations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            candidate_id INTEGER NOT NULL,
            recommendation TEXT NOT NULL,
            FOREIGN KEY (candidate_id) REFERENCES candidates(id)
        )
    """)

    connection.commit()
    connection.close()


def save_candidate(name, education, skills, target_role):
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        INSERT INTO candidates (name, education, skills, target_role)
        VALUES (?, ?, ?, ?)
    """, (name, education, json.dumps(skills), target_role))

    candidate_id = cursor.lastrowid

    connection.commit()
    connection.close()

    return candidate_id


def save_recommendation(candidate_id, recommendation):
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        INSERT INTO recommendations (candidate_id, recommendation)
        VALUES (?, ?)
    """, (candidate_id, recommendation))

    connection.commit()
    connection.close()


if __name__ == "__main__":
    create_tables()
    print("Database and tables created successfully!")
