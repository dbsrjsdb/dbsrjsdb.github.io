#!/bin/bash

START=2
END=19

# Process backwards to avoid filename collisions.
for ((n=END; n>=START; n--)); do
    old=$(printf "%03d" "$n")
    new=$(printf "%03d" "$((n + 1))")

    for file in "$old"-*; do
        [ -e "$file" ] || continue

        suffix="${file#"$old"-}"
        target="$new-$suffix"

        if [ -e "$target" ]; then
            echo "SKIP: $target already exists"
            continue
        fi

        echo "$file -> $target"
        mv -- "$file" "$target"
    done
done