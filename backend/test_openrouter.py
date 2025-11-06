# test_available_models_v2.py
import os
import django
import requests
import json

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'hint_system.settings')
django.setup()

from django.conf import settings

def get_available_models():
    print("🔍 Querying OpenRouter for available models...")
    
    api_key = settings.OPENROUTER_API_KEY
    if not api_key:
        print("❌ No API key found")
        return
    
    # Get models list from OpenRouter
    url = "https://openrouter.ai/api/v1/models"
    headers = {
        "Authorization": f"Bearer {api_key}",
    }
    
    try:
        response = requests.get(url, headers=headers, timeout=30)
        if response.status_code == 200:
            models_data = response.json()
            free_models = []
            
            print("\n📋 Available Free Models:")
            for model in models_data.get('data', []):
                # Look for free models
                if model.get('pricing', {}).get('prompt') == '0' or 'free' in model.get('id', '').lower():
                    model_id = model['id']
                    print(f"✅ {model_id}")
                    print(f"   - Name: {model.get('name', 'N/A')}")
                    print(f"   - Context: {model.get('context_length', 'N/A')}")
                    print(f"   - Description: {model.get('description', 'N/A')[:100]}...")
                    free_models.append(model_id)
                    
            return free_models
        else:
            print(f"❌ Failed to get models: {response.status_code}")
            return []
            
    except Exception as e:
        print(f"💥 Error: {e}")
        return []

def test_specific_models():
    print("\n🧪 Testing Specific Models...")
    
    api_key = settings.OPENROUTER_API_KEY
    url = "https://openrouter.ai/api/v1/chat/completions"
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "Hint System"
    }
    
    # Test these commonly available free models
    test_models = [
        "mistralai/mistral-small-3.2-24b-instruct:free",
        "google/gemma-2-2b-it:free",
        "agentica-org/deepcoder-14b-preview:free",
        "huggingfaceh4/zephyr-orpo-141b-a35b:free",
        "ibm-granite/granite-4.0-h-micro"
    ]
    
    working_models = []
    
    for model in test_models:
        print(f"\n🔍 Testing: {model}")
        
        data = {
            "model": model,
            "messages": [
                {
                    "role": "user", 
                    "content": "Say just 'TEST PASS' and nothing else."
                }
            ],
            "max_tokens": 50
        }
        
        try:
            response = requests.post(url, headers=headers, json=data, timeout=30)
            
            if response.status_code == 200:
                result = response.json()
                content = result['choices'][0]['message']['content'].strip()
                print(f"✅ SUCCESS: {content}")
                working_models.append(model)
            else:
                print(f"❌ Failed: {response.status_code}")
                if response.status_code == 400:
                    error_data = response.json()
                    print(f"   Error: {error_data.get('error', {}).get('message', 'Unknown error')}")
                
        except Exception as e:
            print(f"💥 Exception: {e}")
    
    return working_models

if __name__ == "__main__":
    print("🔑 OpenRouter API Key Status:", "✅ LOADED" if settings.OPENROUTER_API_KEY else "❌ MISSING")
    
    # Get all available models
    available_models = get_available_models()
    
    # Test specific models
    working_models = test_specific_models()
    
    if working_models:
        print(f"\n🎉 WORKING MODELS FOUND:")
        for model in working_models:
            print(f"   ✅ {model}")
    else:
        print(f"\n😞 No models worked. Let's try a different approach...")