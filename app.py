
def greet(name: str) -> str:
    """Return a friendly greeting."""
    return f"Hello, {name.strip() or 'friend'}!"


def calculate_average(numbers: list[float]) -> float:
    """Return the average of a non-empty list of numbers."""
    if not numbers:
        raise ValueError("At least one number is required.")
    return sum(numbers) / len(numbers)


def main() -> None:
    name = input("What is your name? ").strip()
    print(greet(name))

    raw_numbers = input("Enter numbers separated by commas: ").strip()
    if raw_numbers:
        try:
            numbers = [float(value.strip()) for value in raw_numbers.split(",")]
            print(f"Average: {calculate_average(numbers):g}")
        except ValueError as error:
            print(f"Invalid input: {error}")


if __name__ == "__main__":
    main()
