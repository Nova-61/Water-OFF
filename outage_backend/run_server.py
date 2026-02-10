import subprocess
import sys
import os

os.chdir(r'C:\Users\Snake\PycharmProjects\Проекты_для_гитхаба\OFF\outage_backend')
python_exe = r'C:\Users\Snake\PycharmProjects\Проекты_для_гитхаба\OFF\.venv\Scripts\python.exe'

# First populate data
print("Populating data...")
subprocess.run([python_exe, 'populate_data.py'], check=False)

# Then run server
print("\nStarting server at http://localhost:8000")
subprocess.run([python_exe, 'manage.py', 'runserver', '0.0.0.0:8000'])
