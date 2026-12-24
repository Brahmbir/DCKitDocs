---
title: "Constructors"
description: "Built-in types you can write in commands."
---

| Type | Forms | Constants |
|---|---|---|
| AABB | `AABB()`, `AABB(position, size)`, `AABB(x, y, z, w, h, d)` |  |
| Array | `Array()`, `Array(value)` |  |
| Basis | `Basis()`, `Basis(name)`, `Basis(value)`, `Basis(axis, angle)`, `Basis(x, y, z)`, `Basis(quaternion)` | IDENTITY FLIP_X FLIP_Y FLIP_Z |
| Bool | `Bool()`, `Bool(value)` |  |
| Color | `Color()`, `Color(name)`, `Color(r, g, b)`, `Color(r, g, b, a)` |  |
| Dictionary (dict) | `Dictionary()`, `Dictionary(dictionary)` |  |
| Float | `Float()`, `Float(name)`, `Float(value)` | INF NAN |
| Int | `Int()`, `Int(value)` |  |
| KeyValue (kv) | `KeyValue(key, value)` |  |
| NodePath | `NodePath()`, `NodePath(path)` |  |
| Object (obj) | `Object(id)` |  |
| PackedByteArray | `PackedByteArray()`, `PackedByteArray(value)` |  |
| PackedColorArray | `PackedColorArray()`, `PackedColorArray(color)` |  |
| PackedFloat32Array | `PackedFloat32Array()`, `PackedFloat32Array(value)` |  |
| PackedFloat64Array | `PackedFloat64Array()`, `PackedFloat64Array(value)` |  |
| PackedInt32Array | `PackedInt32Array()`, `PackedInt32Array(value)` |  |
| PackedInt64Array | `PackedInt64Array()`, `PackedInt64Array(value)` |  |
| PackedStringArray | `PackedStringArray()`, `PackedStringArray(value)` |  |
| PackedVector2Array | `PackedVector2Array()`, `PackedVector2Array(vector2)` |  |
| PackedVector3Array | `PackedVector3Array()`, `PackedVector3Array(vector3)` |  |
| PackedVector4Array | `PackedVector4Array()`, `PackedVector4Array(vector4)` |  |
| Plane | `Plane()`, `Plane(name)`, `Plane(value)`, `Plane(normal, d)`, `Plane(normal, point)`, `Plane(v1, v2, v3)`, `Plane(a, b, c, d)` | PLANE_XY PLANE_XZ PLANE_YZ |
| Projection | `Projection()`, `Projection(name)`, `Projection(value)`, `Projection(transform)`, `Projection(x, y, z, w)` | IDENTITY ZERO |
| Quaternion | `Quaternion()`, `Quaternion(name)`, `Quaternion(value)`, `Quaternion(axis, angle)`, `Quaternion(basis)`, `Quaternion(x, y, z, w)` | IDENTITY |
| RID | `RID()`, `RID(rid)` |  |
| Rect2 | `Rect2()`, `Rect2(from)`, `Rect2(position, size)`, `Rect2(x, y, w, h)` |  |
| Rect2i | `Rect2i()`, `Rect2i(from)`, `Rect2i(position, size)`, `Rect2i(x, y, w, h)` |  |
| Str | `Str()`, `Str(value)` |  |
| StringName (sname) | `StringName()`, `StringName(value)` |  |
| Transform2D | `Transform2D()`, `Transform2D(name)`, `Transform2D(value)`, `Transform2D(rotation, position)`, `Transform2D(rotation, scale, skew, position)`, `Transform2D(x, y, origin)` | IDENTITY FLIP_X FLIP_Y |
| Transform3D | `Transform3D()`, `Transform3D(name)`, `Transform3D(value)`, `Transform3D(basis, origin)`, `Transform3D(x, y, z, origin)`, `Transform3D(projection)` | IDENTITY FLIP_X FLIP_Y FLIP_Z |
| TypedArray (tarray) | `TypedArray(type)`, `TypedArray(type, value)` |  |
| TypedDictionary (tdict) | `TypedDictionary(key_type, value_type)`, `TypedDictionary(key_type, value_type, dictionary)` |  |
| Vector2 (vec2) | `Vector2()`, `Vector2(name)`, `Vector2(value)`, `Vector2(x, y)` | ZERO ONE INF LEFT RIGHT UP DOWN |
| Vector2i (vec2i) | `Vector2i()`, `Vector2i(name)`, `Vector2i(value)`, `Vector2i(x, y)` | ZERO ONE LEFT RIGHT UP DOWN |
| Vector3 (vec3) | `Vector3()`, `Vector3(name)`, `Vector3(value)`, `Vector3(x, y, z)` | ZERO ONE INF LEFT RIGHT UP DOWN FORWARD BACK MODEL_LEFT MODEL_RIGHT MODEL_TOP MODEL_BOTTOM MODEL_FRONT MODEL_REAR |
| Vector3i (vec3i) | `Vector3i()`, `Vector3i(name)`, `Vector3i(value)`, `Vector3i(x, y, z)` | ZERO ONE LEFT RIGHT UP DOWN FORWARD BACK |
| Vector4 (vec4) | `Vector4()`, `Vector4(name)`, `Vector4(value)`, `Vector4(x, y, z, w)` | ZERO ONE INF |
| Vector4i (vec4i) | `Vector4i()`, `Vector4i(name)`, `Vector4i(value)`, `Vector4i(x, y, z, w)` | ZERO ONE |

`Object(id)` takes an instance id.
