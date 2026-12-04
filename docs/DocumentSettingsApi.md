# .DocumentSettingsApi

All URIs are relative to *https://api.pandadoc.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**getDocumentSettings**](DocumentSettingsApi.md#getDocumentSettings) | **GET** /public/v2/documents/{document_id}/settings | Get Document Settings
[**updateDocumentSettings**](DocumentSettingsApi.md#updateDocumentSettings) | **PATCH** /public/v2/documents/{document_id}/settings | Update Document Settings


# **getDocumentSettings**
> DocumentSettingsResponse getDocumentSettings()

Retrieves the settings for a specified document. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentSettingsApi(configuration);

const body:pd_api.DocumentSettingsApiGetDocumentSettingsRequest = {
  // string | The unique identifier of the document. 
  documentId: "D3okRfgHRX7NEhavcACReB",
};

apiInstance.getDocumentSettings(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentId** | [**string**] | The unique identifier of the document.  | defaults to undefined


### Return type

**DocumentSettingsResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Successfully retrieved document settings. |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found error |  -  |
**429** | Too many requests error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateDocumentSettings**
> DocumentSettingsResponse updateDocumentSettings(documentSettingsUpdateRequest)

Updates the settings for a specified document. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentSettingsApi(configuration);

const body:pd_api.DocumentSettingsApiUpdateDocumentSettingsRequest = {
  // string | The unique identifier of the document. 
  documentId: "D3okRfgHRX7NEhavcACReB",
  // DocumentSettingsUpdateRequest | Settings to change on the document. Only the properties you send are applied — for example, `language`, `qualified_electronic_signature`, `expires_in`, and `suggest_edits`. 
  documentSettingsUpdateRequest: {
    language: "en-US",
    qualifiedElectronicSignature: true,
    expiresIn: 1,
    suggestEdits: true,
  },
};

apiInstance.updateDocumentSettings(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentSettingsUpdateRequest** | **DocumentSettingsUpdateRequest**| Settings to change on the document. Only the properties you send are applied — for example, &#x60;language&#x60;, &#x60;qualified_electronic_signature&#x60;, &#x60;expires_in&#x60;, and &#x60;suggest_edits&#x60;.  |
 **documentId** | [**string**] | The unique identifier of the document.  | defaults to undefined


### Return type

**DocumentSettingsResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Successfully updated document settings. |  -  |
**400** | Bad Request error |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found error |  -  |
**429** | Too many requests error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

