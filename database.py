
import sqlite3
import json

DB_NAME = "career_assistant.db"


def get_connection():
    connection = sqlite3.connect(DB_NAME)
    connection.execute("PRAGMA foreign_keys = ON")
    return connection


# Create database tables
def create_tables():
    connection = get_connection()
    cursor = connection.cursor()

    # Candidates table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS candidates (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            education TEXT NOT NULL,
            skills TEXT NOT NULL,
            target_role TEXT NOT NULL
        )
    """)

    # Recommendations table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS recommendations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            candidate_id INTEGER NOT NULL,
            recommendation TEXT NOT NULL,
            FOREIGN KEY (candidate_id)
                REFERENCES candidates(id)
        )
    """)

    # Chat sessions table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS chat_sessions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP,
            updated_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Chat messages table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS chat_messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            session_id INTEGER NOT NULL,
            role TEXT NOT NULL,
            content TEXT NOT NULL,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (session_id)
                REFERENCES chat_sessions(id)
                ON DELETE CASCADE
        )
    """)

    connection.commit()
    connection.close()


# Save candidate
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


# Save recommendation
def save_recommendation(candidate_id, recommendation):
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        INSERT INTO recommendations (candidate_id, recommendation)
        VALUES (?, ?)
    """, (candidate_id, recommendation))

    connection.commit()
    connection.close()


# Get candidate
def get_candidate(candidate_id):
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute(
        "SELECT * FROM candidates WHERE id = ?",
        (candidate_id,)
    )

    candidate = cursor.fetchone()
    connection.close()

    return candidate


# Get recommendations
def get_recommendations(candidate_id):
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute(
        "SELECT * FROM recommendations WHERE candidate_id = ?",
        (candidate_id,)
    )

    recommendations = cursor.fetchall()
    connection.close()

    return recommendations


# Delete candidate and related recommendations
def delete_candidate(candidate_id):
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute(
        "DELETE FROM recommendations WHERE candidate_id = ?",
        (candidate_id,)
    )

    cursor.execute(
        "DELETE FROM candidates WHERE id = ?",
        (candidate_id,)
    )

    deleted = cursor.rowcount

    connection.commit()
    connection.close()

    return deleted


# Create a new chat session
def create_chat_session(title):
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        INSERT INTO chat_sessions (title)
        VALUES (?)
    """, (title,))

    session_id = cursor.lastrowid

    connection.commit()
    connection.close()

    return session_id


# Save a chat message
def save_chat_message(session_id, role, content):
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        INSERT INTO chat_messages (session_id, role, content)
        VALUES (?, ?, ?)
    """, (session_id, role, content))

    cursor.execute("""
        UPDATE chat_sessions
        SET updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
    """, (session_id,))

    connection.commit()
    connection.close()


# Get all chat sessions
def get_chat_sessions():
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        SELECT id, title, created_at, updated_at
        FROM chat_sessions
        ORDER BY updated_at DESC
    """)

    sessions = cursor.fetchall()
    connection.close()

    return sessions


# Get messages from one chat session
def get_chat_messages(session_id):
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute("""
        SELECT id, role, content, created_at
        FROM chat_messages
        WHERE session_id = ?
        ORDER BY id ASC
    """, (session_id,))

    messages = cursor.fetchall()
    connection.close()

    return messages


# Delete a chat session and its messages
def delete_chat_session(session_id):
    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute(
        "DELETE FROM chat_sessions WHERE id = ?",
        (session_id,)
    )

    deleted = cursor.rowcount

    connection.commit()
    connection.close()

    return deleted


if __name__ == "__main__":
    create_tables()
    print("Database and all tables created successfully!")
