from setuptools import setup, find_packages

setup(
    name="f1_leaderboard",
    version="0.1",
    packages=find_packages(where="src"),
    package_dir={"": "src"},
)