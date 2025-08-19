import math
import unittest

def ensure_positive_int(value):
    if not isinstance(value, int) or value <= 0:
        raise ValueError("Input must be a positive integer.")
    return value

def is_square(integer):
    integer = ensure_positive_int(integer)
    root = math.sqrt(integer)
    if int(root + 0.5) ** 2 == integer:
        return True
    else:
        return False

class TestIsSquare(unittest.TestCase):
    
    def test_perfect_squares(self):
        self.assertTrue(is_square(1))
        self.assertTrue(is_square(4))
        self.assertTrue(is_square(9))
        self.assertTrue(is_square(16))
        self.assertTrue(is_square(25))

    def test_non_perfect_squares(self):
        self.assertFalse(is_square(2))
        self.assertFalse(is_square(3))
        self.assertFalse(is_square(5))
        self.assertFalse(is_square(10))

    def test_invalid_inputs(self):
        with self.assertRaises(ValueError):
            is_square(-1)
        with self.assertRaises(ValueError):
            is_square(0)
        with self.assertRaises(ValueError):
            is_square(3.5)
        with self.assertRaises(ValueError):
            is_square("a")

if __name__ == '__main__':
    unittest.main()