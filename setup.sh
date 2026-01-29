#!/bin/bash

# Learning System Setup Script
# Merges learning commands into projects that may already have .claude folders

LEARNING_SYSTEM_DIR="$(cd "$(dirname "$0")" && pwd)"
CLAUDE_DIR="$LEARNING_SYSTEM_DIR/.claude"

echo "📚 Learning System Setup"
echo "========================"
echo ""

# Check if .claude exists in learning system
if [ ! -d "$CLAUDE_DIR" ]; then
    echo "❌ Error: .claude folder not found at $CLAUDE_DIR"
    exit 1
fi

show_help() {
    echo "This script adds learning commands to any project (even those with existing .claude folders)."
    echo ""
    echo "Usage:"
    echo "  ./setup.sh <command> [options]"
    echo ""
    echo "Commands:"
    echo "  link <project-path>     Add learning system to a project via symlinks"
    echo "  copy <project-path>     Copy learning system to a project (standalone)"
    echo "  sandbox <project-path>  Create a learning sandbox from a project"
    echo "  unlink <project-path>   Remove learning system from a project"
    echo ""
    echo "Examples:"
    echo "  ./setup.sh link ~/Projects/my-react-app"
    echo "  ./setup.sh sandbox ~/Projects/my-api"
    echo "  ./setup.sh copy ~/Projects/my-mobile-app"
    echo ""
    echo "The 'link' and 'copy' commands work with projects that already have"
    echo ".claude folders - they merge the learning commands alongside existing ones."
}

link_to_project() {
    TARGET_PROJECT="$1"
    
    if [ ! -d "$TARGET_PROJECT" ]; then
        echo "❌ Error: Target project not found: $TARGET_PROJECT"
        exit 1
    fi
    
    TARGET_CLAUDE="$TARGET_PROJECT/.claude"
    
    # Create .claude if it doesn't exist
    if [ ! -d "$TARGET_CLAUDE" ]; then
        echo "Creating .claude folder..."
        mkdir -p "$TARGET_CLAUDE/commands"
    fi
    
    # Create commands folder if needed
    if [ ! -d "$TARGET_CLAUDE/commands" ]; then
        mkdir -p "$TARGET_CLAUDE/commands"
    fi
    
    # Symlink the Learning-modes folder
    if [ -e "$TARGET_CLAUDE/commands/Learning-modes" ]; then
        echo "⚠️  Learning-modes already exists. Removing old link..."
        rm -rf "$TARGET_CLAUDE/commands/Learning-modes"
    fi
    ln -s "$CLAUDE_DIR/commands/Learning-modes" "$TARGET_CLAUDE/commands/Learning-modes"
    echo "✅ Linked: commands/Learning-modes"
    
    # Symlink the learning-state folder
    if [ -e "$TARGET_CLAUDE/learning-state" ]; then
        echo "⚠️  learning-state already exists. Removing old link..."
        rm -rf "$TARGET_CLAUDE/learning-state"
    fi
    ln -s "$CLAUDE_DIR/learning-state" "$TARGET_CLAUDE/learning-state"
    echo "✅ Linked: learning-state"
    
    # Symlink the start-learning command
    if [ -e "$TARGET_CLAUDE/commands/start-learning.md" ]; then
        rm "$TARGET_CLAUDE/commands/start-learning.md"
    fi
    ln -s "$CLAUDE_DIR/commands/start-learning.md" "$TARGET_CLAUDE/commands/start-learning.md"
    echo "✅ Linked: commands/start-learning.md"
    
    # Symlink the main documentation
    if [ -e "$TARGET_CLAUDE/CODE_MASTERY_LEARNING_SYSTEM.md" ]; then
        rm "$TARGET_CLAUDE/CODE_MASTERY_LEARNING_SYSTEM.md"
    fi
    ln -s "$CLAUDE_DIR/CODE_MASTERY_LEARNING_SYSTEM.md" "$TARGET_CLAUDE/CODE_MASTERY_LEARNING_SYSTEM.md"
    echo "✅ Linked: CODE_MASTERY_LEARNING_SYSTEM.md"
    
    echo ""
    echo "🎉 Success! Learning system linked to: $TARGET_PROJECT"
    echo ""
    echo "Your existing .claude content is preserved."
    echo "Learning commands are now available alongside your project commands."
    echo ""
    echo "Progress is tracked centrally in:"
    echo "  $CLAUDE_DIR/learning-state/"
}

copy_to_project() {
    TARGET_PROJECT="$1"
    
    if [ ! -d "$TARGET_PROJECT" ]; then
        echo "❌ Error: Target project not found: $TARGET_PROJECT"
        exit 1
    fi
    
    TARGET_CLAUDE="$TARGET_PROJECT/.claude"
    
    # Create .claude if it doesn't exist
    if [ ! -d "$TARGET_CLAUDE" ]; then
        mkdir -p "$TARGET_CLAUDE/commands"
    fi
    
    if [ ! -d "$TARGET_CLAUDE/commands" ]; then
        mkdir -p "$TARGET_CLAUDE/commands"
    fi
    
    # Copy Learning-modes
    if [ -d "$TARGET_CLAUDE/commands/Learning-modes" ]; then
        echo "⚠️  Removing existing Learning-modes..."
        rm -rf "$TARGET_CLAUDE/commands/Learning-modes"
    fi
    cp -r "$CLAUDE_DIR/commands/Learning-modes" "$TARGET_CLAUDE/commands/"
    echo "✅ Copied: commands/Learning-modes"
    
    # Copy learning-state
    if [ -d "$TARGET_CLAUDE/learning-state" ]; then
        echo "⚠️  Preserving existing learning-state..."
    else
        cp -r "$CLAUDE_DIR/learning-state" "$TARGET_CLAUDE/"
        echo "✅ Copied: learning-state (fresh)"
    fi
    
    # Copy start-learning
    cp "$CLAUDE_DIR/commands/start-learning.md" "$TARGET_CLAUDE/commands/"
    echo "✅ Copied: commands/start-learning.md"
    
    # Copy documentation
    cp "$CLAUDE_DIR/CODE_MASTERY_LEARNING_SYSTEM.md" "$TARGET_CLAUDE/"
    echo "✅ Copied: CODE_MASTERY_LEARNING_SYSTEM.md"
    
    echo ""
    echo "🎉 Success! Learning system copied to: $TARGET_PROJECT"
    echo ""
    echo "This project now has its own independent learning state."
    echo "Progress will be tracked separately from other projects."
}

create_sandbox() {
    SOURCE_PROJECT="$1"
    
    if [ ! -d "$SOURCE_PROJECT" ]; then
        echo "❌ Error: Source project not found: $SOURCE_PROJECT"
        exit 1
    fi
    
    # Get project name
    PROJECT_NAME=$(basename "$SOURCE_PROJECT")
    SANDBOX_DIR="$LEARNING_SYSTEM_DIR/sandboxes/${PROJECT_NAME}-sandbox"
    
    # Create sandboxes directory if needed
    mkdir -p "$LEARNING_SYSTEM_DIR/sandboxes"
    
    # Check if sandbox already exists
    if [ -d "$SANDBOX_DIR" ]; then
        echo "⚠️  Sandbox already exists: $SANDBOX_DIR"
        read -p "Remove and recreate? (y/n) " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            rm -rf "$SANDBOX_DIR"
        else
            echo "Aborted."
            exit 0
        fi
    fi
    
    echo "Creating sandbox for: $PROJECT_NAME"
    echo "Location: $SANDBOX_DIR"
    echo ""
    
    # Copy the entire project
    echo "📦 Copying project files..."
    cp -r "$SOURCE_PROJECT" "$SANDBOX_DIR"
    
    # Remove git history to start fresh
    if [ -d "$SANDBOX_DIR/.git" ]; then
        rm -rf "$SANDBOX_DIR/.git"
        echo "🔓 Removed git history (sandbox is detached)"
    fi
    
    # Add learning system
    echo "📚 Adding learning system..."
    
    TARGET_CLAUDE="$SANDBOX_DIR/.claude"
    mkdir -p "$TARGET_CLAUDE/commands"
    
    # Symlink to central learning system
    ln -s "$CLAUDE_DIR/commands/Learning-modes" "$TARGET_CLAUDE/commands/Learning-modes"
    ln -s "$CLAUDE_DIR/learning-state" "$TARGET_CLAUDE/learning-state"
    ln -s "$CLAUDE_DIR/commands/start-learning.md" "$TARGET_CLAUDE/commands/start-learning.md"
    ln -s "$CLAUDE_DIR/CODE_MASTERY_LEARNING_SYSTEM.md" "$TARGET_CLAUDE/CODE_MASTERY_LEARNING_SYSTEM.md"
    
    # Create sandbox marker
    cat > "$SANDBOX_DIR/SANDBOX_INFO.md" << EOF
# Learning Sandbox

**Source project:** $SOURCE_PROJECT
**Created:** $(date)

## What is this?

This is a **learning sandbox** - a copy of your project where you can:
- Experiment freely without affecting the original
- Have AI implement features multiple ways
- Break things and learn from failures
- Practice refactoring on real code

## Safe to:
- ✅ Delete files
- ✅ Rewrite entire components
- ✅ Try wild experiments
- ✅ Let AI make mistakes

## Learning Commands Available:
- \`/examine\` - Deep-read code
- \`/write\` - Implement with guidance
- \`/refactor\` - Improve code
- \`/spec\` - Write specifications
- \`/session\` - Start learning session

## To reset sandbox:
\`\`\`bash
cd "$LEARNING_SYSTEM_DIR"
./setup.sh sandbox "$SOURCE_PROJECT"
\`\`\`

## Your progress is tracked in:
$CLAUDE_DIR/learning-state/

EOF
    
    echo ""
    echo "🎉 Sandbox created!"
    echo ""
    echo "Location: $SANDBOX_DIR"
    echo ""
    echo "This is a SAFE COPY of your project. You can:"
    echo "  • Experiment freely"
    echo "  • Break things"
    echo "  • Have AI reimplement features multiple ways"
    echo "  • Learn from mistakes"
    echo ""
    echo "To start:"
    echo "  cd \"$SANDBOX_DIR\""
    echo "  claude  (or cursor .)"
    echo ""
    echo "Learning progress is tracked centrally, experiments are isolated."
}

unlink_from_project() {
    TARGET_PROJECT="$1"
    
    if [ ! -d "$TARGET_PROJECT" ]; then
        echo "❌ Error: Target project not found: $TARGET_PROJECT"
        exit 1
    fi
    
    TARGET_CLAUDE="$TARGET_PROJECT/.claude"
    
    # Remove symlinks (not the actual content)
    if [ -L "$TARGET_CLAUDE/commands/Learning-modes" ]; then
        rm "$TARGET_CLAUDE/commands/Learning-modes"
        echo "✅ Removed: Learning-modes symlink"
    fi
    
    if [ -L "$TARGET_CLAUDE/learning-state" ]; then
        rm "$TARGET_CLAUDE/learning-state"
        echo "✅ Removed: learning-state symlink"
    fi
    
    if [ -L "$TARGET_CLAUDE/commands/start-learning.md" ]; then
        rm "$TARGET_CLAUDE/commands/start-learning.md"
        echo "✅ Removed: start-learning.md symlink"
    fi
    
    if [ -L "$TARGET_CLAUDE/CODE_MASTERY_LEARNING_SYSTEM.md" ]; then
        rm "$TARGET_CLAUDE/CODE_MASTERY_LEARNING_SYSTEM.md"
        echo "✅ Removed: CODE_MASTERY_LEARNING_SYSTEM.md symlink"
    fi
    
    echo ""
    echo "🧹 Learning system removed from: $TARGET_PROJECT"
    echo "Your project's other .claude content is preserved."
}

# Main command router
case "$1" in
    link)
        if [ -z "$2" ]; then
            echo "❌ Error: Please provide a project path"
            echo "Usage: ./setup.sh link <project-path>"
            exit 1
        fi
        link_to_project "$2"
        ;;
    copy)
        if [ -z "$2" ]; then
            echo "❌ Error: Please provide a project path"
            echo "Usage: ./setup.sh copy <project-path>"
            exit 1
        fi
        copy_to_project "$2"
        ;;
    sandbox)
        if [ -z "$2" ]; then
            echo "❌ Error: Please provide a project path"
            echo "Usage: ./setup.sh sandbox <project-path>"
            exit 1
        fi
        create_sandbox "$2"
        ;;
    unlink)
        if [ -z "$2" ]; then
            echo "❌ Error: Please provide a project path"
            echo "Usage: ./setup.sh unlink <project-path>"
            exit 1
        fi
        unlink_from_project "$2"
        ;;
    help|--help|-h|"")
        show_help
        ;;
    *)
        echo "❌ Unknown command: $1"
        echo ""
        show_help
        exit 1
        ;;
esac
