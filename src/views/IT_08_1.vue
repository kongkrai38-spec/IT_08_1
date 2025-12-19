<script setup>
import { ref, onMounted } from "vue";

const userName = "Blend 285";
const commentText = ref("");
const comments = ref([]);

const loadComments = async () => {
  try {
    const res = await fetch("http://localhost:5152/api/comment");
    comments.value = await res.json();
  } catch (error) {
    console.error("Error loading comments:", error);
  }
};

const addComment = async () => {
  if (!commentText.value.trim()) return;

  const payload = {
    userName: userName,
    message: commentText.value
  };

  try {
    const res = await fetch("http://localhost:5152/api/comment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    console.log("Response status:", res.status);
    
    if (!res.ok) {
      const errorText = await res.text();
      console.error("Error response:", errorText);
      alert(`เกิดข้อผิดพลาด: ${res.status} - ${errorText}`);
      return;
    }
    const responseText = await res.text();
    console.log("Response text:", responseText);
    
    const data = JSON.parse(responseText);
    console.log("Parsed data:", data);
    
    comments.value.push(data);
    commentText.value = "";
  } catch (error) {
    console.error("Error adding comment:", error);
    alert("ไม่สามารถส่งความคิดเห็นได้: " + error.message);
  }
};

onMounted(loadComments);
</script>

<template>
  <div class="container">
    <h2 class="header">IT 08-1</h2>

    <div class="post">
      <img 
        src="../assets/13937.jpg" 
        alt="Post image"
        class="post-image"
      />
      <p class="post-caption">
        <b>Change can</b>
      </p>
    </div>

    <div class="comment-input-section">
      <input
        type="text"
        placeholder="แสดงความคิดเห็น..."
        v-model="commentText"
        @keyup.enter="addComment"
        class="comment-input"
      />
      <button @click="addComment" class="submit-btn">ส่ง</button>
    </div>

    <div class="comments-section">
      <div 
        class="comment" 
        v-for="(c, i) in comments" 
        :key="i"
      >

        <div class="comment-user">{{ c.userName }}</div>
        <div class="comment-text">{{ c.message }}</div>
        <div class="comment-date">{{ new Date(c.createdAt).toLocaleString('th-TH') }}</div>
      </div>

      <div v-if="comments.length === 0" class="no-comments">
        ยังไม่มีความคิดเห็น
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.header {
  color: #333;
  font-size: 24px;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #e0e0e0;
}

.post {
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.post-image {
  width: 100%;
  height: auto;
  display: block;
}

.post-caption {
  padding: 15px;
  margin: 0;
  font-size: 16px;
  color: #333;
}

.post-caption b {
  font-weight: 600;
}

.comment-input-section {
  margin-bottom: 20px;
  display: flex;
  gap: 10px;
}

.comment-input {
  flex: 1;
  padding: 12px 16px;
  font-size: 14px;
  border: 1px solid #ddd;
  border-radius: 20px;
  outline: none;
  transition: all 0.3s ease;
  box-sizing: border-box;
}

.comment-input:focus {
  border-color: #4CAF50;
  box-shadow: 0 0 0 2px rgba(76, 175, 80, 0.1);
}

.submit-btn {
  padding: 10px 30px;
  background: #4CAF50;
  color: white;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.3s ease;
  white-space: nowrap;
}

.submit-btn:hover {
  background: #45a049;
}

.submit-btn:active {
  transform: scale(0.98);
}

.comments-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.comment {
  background: #f5f5f5;
  padding: 12px 16px;
  border-radius: 8px;
  border-left: 3px solid #4CAF50;
  transition: background 0.2s ease;
}

.comment:hover {
  background: #eeeeee;
}

.comment-user {
  font-weight: 600;
  color: #333;
  margin-bottom: 6px;
  font-size: 14px;
}

.comment-text {
  color: #555;
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 4px;
}

.comment-date {
  font-size: 11px;
  color: #999;
  font-style: italic;
}

.no-comments {
  text-align: center;
  color: #999;
  padding: 40px 20px;
  font-style: italic;
}

@media (max-width: 768px) {
  .container {
    padding: 15px;
  }

  .header {
    font-size: 20px;
  }

  .post-caption {
    padding: 12px;
    font-size: 14px;
  }

  .comment-input-section {
    flex-direction: column;
  }

  .submit-btn {
    width: 100%;
  }
}
</style>