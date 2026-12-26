class_name SaveStore
extends RefCounted

## Crash-Safe Atomic Profile, Ghost Replay & Mid-Race Checkpoint Storage
## Always writes to `<path>.tmp`, flushes to storage, and atomically renames over `<path>`.

static func save_atomic(user_path: String, payload: Dictionary) -> bool:
	var abs_target := ProjectSettings.globalize_path(user_path)
	var abs_tmp := abs_target + ".tmp"
	var dir_path := abs_target.get_base_dir()
	DirAccess.make_dir_recursive_absolute(dir_path)

	var f := FileAccess.open(abs_tmp, FileAccess.WRITE)
	if f == null:
		return false
	f.store_string(JSON.stringify(payload))
	f.flush()
	f = null

	var err := DirAccess.rename_absolute(abs_tmp, abs_target)
	if err != OK:
		DirAccess.remove_absolute(abs_target)
		err = DirAccess.rename_absolute(abs_tmp, abs_target)
	return err == OK


static func load_json(user_path: String) -> Dictionary:
	if not FileAccess.file_exists(user_path):
		return {}
	var txt := FileAccess.get_file_as_string(user_path)
	if txt.is_empty():
		return {}
	var parsed: Variant = JSON.parse_string(txt)
	if parsed is Dictionary:
		return parsed
	return {}
