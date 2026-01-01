import time
import os
import redis

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://lcloud:lcloud_dev@localhost:5432/lcloud")
REDIS_URL = os.getenv("REDIS_URL", "redis://localhost:6379/0")

def main():
    print("Data Processor Service Started")
    r = redis.from_url(REDIS_URL)
    
    while True:
        try:
            message = r.brpop('tasks', timeout=5)
            if message:
                _, task = message
                print(f"Processing task: {task.decode()}")
                time.sleep(1)
            else:
                print("Waiting for tasks...")
        except Exception as e:
            print(f"Error: {e}")
            time.sleep(5)

if __name__ == "__main__":
    main()
