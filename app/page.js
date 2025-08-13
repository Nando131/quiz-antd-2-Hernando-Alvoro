"use client";
import { Typography, Divider, Button, Space } from "antd";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main style={{ padding: 24, maxWidth: 500, margin: "0 auto" }}>
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Typography.Title level={2}>Emergency Contacts</Typography.Title>
      </motion.div>

      {/* Contact 1 */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Typography.Paragraph>
          <strong>John Doe</strong> — 0812-3456-7890
        </Typography.Paragraph>
        <Space>
          <Button type="primary">Call</Button>
          <Button danger>Delete</Button>
        </Space>
      </motion.div>

      <Divider />

      {/* Contact 2 */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Typography.Paragraph>
          <strong>Jane Smith</strong> — 0821-9876-5432
        </Typography.Paragraph>
        <Space>
          <Button type="primary">Call</Button>
          <Button danger>Delete</Button>
        </Space>
      </motion.div>

      {/* Bonus: Back button */}
      <motion.div
        style={{ marginTop: 32 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <Button ghost>Back</Button>
      </motion.div>
    </main>
  );
}
