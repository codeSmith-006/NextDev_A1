# How do Pick and Omit utility types prevent code duplication while creating specialized "slices" of a master interface? Discuss how this keeps your code DRY (Don't Repeat Yourself).


Pick and Omit are special types in interface for utilities that helps us to make repeat the same code again and again

- `Pick`
- `Omit`

This follows the DRY principle:

## DRY = Don't Repeat Yourself

that means we don't need to repeat the same code again and again.

---

# The Problem Without `Pick` and `Omit`

suppose we have a interface called User with property id, name, age, gender, isVerified etc
and now i wanna create a type called InitialInfo that contain only id and name. then i will have to rewrite the id: number; name: string and same for other types also . thats where come the Pick


# `Pick`

The `Pick` utility allows us to only keep what we need from the other type

Example:

type InitialInfo = Pick<User, "id" | "name">; // that means Pick from User type only id and name property


Now TypeScript automatically creates:

```ts
{
  id: string;
  name: string;
}

# `Omit`

`Omit` does the opposite of `Pick`.
Instead of selecting properties, it removes properties. means if i just wanted the property without id and name then i will use Omit

Example:


type DetailedInfo = Omit<User, "id" | "name">; that means it will create without id and name from the User type
```

Now TypeScript creates:

```ts
{
  email: string;
  age: number;
}
---

# Creating Specialized "Slices"

`Pick` and `Omit` help us create smaller specialized slices from a large master interface.

suppose i have a detailed type of User and from this type i will create another types according to need by Pick Omit . So i have User type then i will slices it by smaller other interfaces