import Std

theorem evenFiberAdjustment (d : Nat) :
    let t := 2 * (d / 12)
    let r := d % 12
    6 * t + r = d ∧ r < 12 := by
  dsimp
  omega

theorem treeBoundaryCount (s b : Nat) (positive : 0 < s)
    (degreeSum : 6 * s = 2 * (s - 1) + b) : b = 4 * s + 2 := by
  omega

#print axioms evenFiberAdjustment
#print axioms treeBoundaryCount
