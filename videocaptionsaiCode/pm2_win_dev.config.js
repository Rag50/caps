module.exports = {
    apps: [
        {
            name: "video-captions-backend",
            cwd: "cd ./backend/index.js",
            script: "npm",
            args: "run dev",
            watch: false,
            instances: 1,
            max_memory_restart: "500M",
            ignore_watch: ["frontend", ".git", "backend/log", "log", "node_modules", ".idea", "backend/uploads", "/uploads"],
            env: {
                VIDEOCAPTIONSPORT: 3200,
                NODE_ENV: "development",
                MONGODB_URL:"mongodb+srv://videocapitonsdbuser:videocapitonsdbuser@hazelnutventures.spg8la8.mongodb.net/videocaptionsaiDB",
                type: "service_account", //TODO: need to change the service account details, if not nessary remove this
                project_id: "videocaptionsai",
                private_key_id: "357f8eaf6df5c898e3a6199b0bd5fb9f8a65f70c",
                private_key:
                    "-----BEGIN PRIVATE KEY-----\nMIIEvwIBADANBgkqhkiG9w0BAQEFAASCBKkwggSlAgEAAoIBAQDB3WRpQiNNanlt\nG9nBUiZ1YPskzZtfc2VqtQvfc3RIqCjk9r7Mu842U4s2Sgra/viVIi410lKPxeWi\nHaCbWpI4hgGiYSze3Bj0gvZSSkiBIx7pEFZLahJ15RMvk4EHwx539DoZEig8tNd5\nIekGVJfLMYFr016lsOQ5oNv3EpZAWXnX3M6MvCeXicypAbsv6B+NUqV5Qh5cbutT\nSc4xT7V9gGan4S2pxCzKls+r1nEM7cxxelrjkkWdIpA7M9wlpnZ+gHO0ii/TZ9Y7\no7u8h1ni5CiP40MBElPdIR7STX6lyZ9MiwhJs+axG51S1w96UAgCtJj6UruKdh9U\n8sUqNbBfAgMBAAECggEARDoewv6QPwgYWOJi1esL9uZdLJwhsMuDZzT1SzwuMf3g\neoguKQ51aeAoD8CqJl1ybcXcPnvZK5kpkk7b/aC38iWTQKrzaDFMpQzMFLTo5G3Q\nTJS/0gWwHoaypF1EnU85k1zD75vYxlictphNErnFvDCdjC2U0zo4b+GhWEhV0aou\nGCMfafhOFLNGjGcXHOfq4Vamni2Nbcbr6KezvwpSEzT+3XNcZMLF3qAUOpaGCZf9\n4qg4X/7c6RBtL60KbEzgNCc63W3ZoAzKcLelQZQJkb546nfIIz5YFxbQmCM2RPGE\ne+K2EEZ3IHDWB0Jot0dKJvuoP1doDqF8QXCc61r5+QKBgQD29QcwYBOtnADwz7hZ\nHz4t9X89QOoAltASblPVHG3OCJ43Gl+DEnWI8WL+I6jR2wFGkahdVeBNA2vaUvTw\nqu+s2uABEd0ZKWbkOTVtmKwgMGH770FolzEX8KXtHRb5eU+X+uDGJmQM/YBMKKoB\nEn6MXKbCc/1HWjs4xJIcQcCjRwKBgQDI9q13LnnZBTQlZuPc8hF5ksq7xaReC11a\njNNWs5ikUQmcFRfY6Dgj6dRqfsY4JGYqgjlkKJ3geKrWSzoVwiVWM1MeY9Lrf/5l\n7jqr6mcvnx4XD+rRoNJUXXv9xOjXvWFpP9CyIU7kMnBc8hNDAjWpG79oYA5elUtb\nS9XTXmkmKQKBgQDIoXpsr7Fs+u+8tFUFep9ugSMVJXa2cc+rGZzb5xPCLjgzdiag\nes+oKMuOwnO1wiIALffFlC39A0mM/pZmK8k5+jvAQr4IYh1oTp38Yut73zLLla3j\nBenplCWJRHfUx9yFEVmpQalI8G5Z8TNkWZ0b9W25Trg3TrQMQ46cjEKvowKBgQC5\nCil+69RV92ykY7C76Ege4QK7EqjdzykOD00pMAUEh3mJtgJXPrsylkN4K3Lojttj\nmLSvfJah8XmcB3hcQH+Qd4G5IcE8BoZ/5HMxiIuqVaCnK4jTrHj+JXXdnEmpHD9t\nYc0Pt4ukoqzDaEJEGOy/4UTFHm0cuerBDXq9PNkkwQKBgQCbUpDfnURD/g7Lpn2w\nJ5rq/OD8hNBSBn1Yxo2K38xpnCW/ca5h8Pw3ZUMukYPacpR6/RcsEYh7Xz4b9YMC\nu3h/kwk6rw3jpKKo1q8zTDTmU/zwZrizIXBTMF0PuxZYkLyPWTz3O4WFtNKVLdrX\nopR+o2PMsLc9hnUS0RHGFqmEZA==\n-----END PRIVATE KEY-----\n",
                client_id: "115579270714823701983",
                auth_uri: "https://accounts.google.com/o/oauth2/auth",
                token_uri: "https://oauth2.googleapis.com/token",
                auth_provider_x509_cert_url:
                    "https://www.googleapis.com/oauth2/v1/certs",
                client_x509_cert_url:
                    "https://www.googleapis.com/robot/v1/metadata/x509/getmagiclink%40getmagiclink.iam.gserviceaccount.com",
                universe_domain: "googleapis.com",
                AWS_ACCESS_ID: "AKIA3MMPTYCMOPYVVPS6", //TODO: need to change AWS_ACCESS_ID
                AWS_ACCESS_KEY: "ShMsP1j5vpP/Z9TWTcA7agxluQz2sGnEmrVpPrTV", //TODO: need to change AWS_ACCESS_KEY
                AWS_BUCKET_NAME: "testi.exponentialhost.com",
                VIDEOCAPITONS_YOUR_DOMAIN: "http://localhost:3201",
                VIDEOCAPITONS_STRIPE_9_PRICE_KEY: "price_1OXz1xAhFqaTvXRf65Uc3vDQ", //TODO: need to change to price key
                VIDEOCAPITONS_STRIPE_29_PRICE_KEY: "price_1OXz3OAhFqaTvXRfrSEcDJco", //TODO: need to change to price key
                VIDEOCAPITONS_STRIPE_99_PRICE_KEY: "price_1OXz3tAhFqaTvXRfwwan8Vlw", //TODO: need to change to price key
                VIDEOCAPITONS_STRIPE_TEST_KEY: "sk_test_51MWE2KAhFqaTvXRfbouaxRVLyANQzclZLcqE3FVNbmKrUh5eW3UAUxzg85iCJXTILqD5lkuLgFQk57dO1MF9ZwDB0073X6xGOQ",
                VIDEOCAPITONS_WEBHOOK_ENDPOINT_SECRET: "whsec_e2c89eca553b331f3d7f75901ab05b46da44abcdcbb768a59e521c8affd702bf",
            },
        },
        {
            name: "video-captions-frontend",
            cwd: "cd ./frontend",
            script: "npm",
            args: "run dev",
            watch: false,
            instances: 1,
            max_memory_restart: "500M",
            env: {
                API_URL: "http://localhost:3200",
                NODE_ENV: "development",
                NEXT_CLIENT_ID:
                    "301534387052-dk76m0rorg6mh37qoebjernhv2e9c4u9.apps.googleusercontent.com", //TODO: need to change NEXT_CLIENT_ID
                NEXT_CLIENT_SECRET: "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", //TODO: need to change NEXT_CLIENT_SECRET
                NEXTAUTH_SECRET: "xjhdC7yG127A0TxzqhKLB0lLXWvBmJBcRqQhzB5Agno=", //TODO: need to change NEXTAUTH_SECRET
                NEXTAUTH_URL: "http://localhost:3201",
                NEXTAUTH_BACKEND_URL: "http://localhost:3200",
                NEXT_PUBLIC_API_HOST: "http://localhost:3201",
                NEXT_PUBLIC_GOOGLE_ANALYTICS: "G-FT9748QJK4",
                NEXT_PUBLIC_GOOGLE_TAG_MANAGER: "GTM-TLQ6KPND",
            },
        },
    ],
};
